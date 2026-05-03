import { type MessageSource } from './services/messageTypes';

// background.ts
/// <reference types="chrome"/>

interface Message {
  action: string;
  data?: any;
}

// 记录已注入 Content Script 的标签页
const injectedTabs = new Set<number>();

// 检查并确保 Content Script 已注入
async function ensureContentScriptInjected(tabId: number, tabUrl?: string): Promise<boolean> {
  if (injectedTabs.has(tabId)) {
    return true;
  }

  // 检查是否是小红书页面
  if (tabUrl && !isXiaohongshuPage(tabUrl)) {
    console.log('当前页面不是小红书页面，跳过 Content Script 注入');
    return false;
  }

  try {
    // 尝试先发送一个测试消息，检查 Content Script 是否已经在运行
    await chrome.tabs.sendMessage(tabId, { action: 'ping' });
    injectedTabs.add(tabId);
    return true;
  } catch {
    // Content Script 没有在运行，尝试编程式注入
    console.log('Content Script 未运行，尝试编程式注入...');

    try {
      // 注入 Content Script
      await chrome.scripting.executeScript({
        target: { tabId: tabId },
        files: ['src/content/main.ts'],
      });

      // 等待 Content Script 初始化
      await new Promise((resolve) => setTimeout(resolve, 200));

      // 再次测试连接
      await chrome.tabs.sendMessage(tabId, { action: 'ping' });
      injectedTabs.add(tabId);
      console.log('Content Script 编程式注入成功');
      return true;
    } catch (injectError) {
      console.error('Content Script 编程式注入失败:', injectError);
      return false;
    }
  }
}

// 记录 side panel 的运行状态
const sidePanelStatus = {
  isRunning: false,
  tabId: null as number | null,
  port: null as chrome.runtime.Port | null,
};

// 扩展安装时初始化
chrome.runtime.onInstalled.addListener((): void => {
  console.log('侧边栏扩展已安装');

  // 设置点击扩展图标时自动打开侧边栏
  chrome.sidePanel.setPanelBehavior({
    openPanelOnActionClick: true,
  });
});

// 监听标签页更新
chrome.tabs.onUpdated.addListener(
  async (
    tabId: number,
    changeInfo: chrome.tabs.OnUpdatedInfo,
    tab: chrome.tabs.Tab
  ): Promise<void> => {
    if (
      changeInfo.status === 'complete' &&
      tab.url &&
      isXiaohongshuPage(tab.url)
    ) {
      // 根据不同网站更新扩展图标标题
      const title = '打开小红书AI帮手';
      chrome.action.setTitle({
        tabId: tabId,
        title: title,
      });
    }
  }
);

// 监听连接事件 - 用于追踪 side panel 状态
chrome.runtime.onConnect.addListener((port) => {
  if (port.name === 'sidepanel') {
    console.log('Side panel 已连接，标签页ID:', port.sender?.tab?.id);
    sidePanelStatus.isRunning = true;
    sidePanelStatus.tabId = port.sender?.tab?.id || null;
    sidePanelStatus.port = port;

    port.onDisconnect.addListener(() => {
      console.log('Side panel 已断开连接');
      sidePanelStatus.isRunning = false;
      sidePanelStatus.tabId = null;
      sidePanelStatus.port = null;
    });
  }
});

// 监听来自侧边栏的消息
chrome.runtime.onMessage.addListener(
  (
    message: Message,
    sender: chrome.runtime.MessageSender,
    sendResponse: (response?: any) => void
  ): boolean => {
    switch (message.action) {
      case 'postContentCollected':
        console.log('文案生成收到内容收集:', message.data);
        handleContentCollected(message.data, sender, 'post', sendResponse);
        return false;

      case 'commentContentCollected':
        console.log('评论页面收到内容收集:', message.data);
        handleContentCollected(message.data, sender, 'comment', sendResponse);
        return false;

      case 'applyContentToPage':
        handleApplyContentToPage(message.data, sendResponse);
        return true;

      case 'applyCommentToPage':
        handleApplyCommentToPage(message.data, sendResponse);
        return true;

      default:
        console.log('未知消息类型:', message.action);
        sendResponse({ error: '未知消息类型' });
        return false;
    }
  }
);

// 处理内容收集事件
function handleContentCollected(
  data: any,
  sender: chrome.runtime.MessageSender,
  type: MessageSource,
  sendResponse: (response: any) => void
): void {
  try {
    console.log('处理内容收集:', data);

    // 从sender获取标签页信息
    if (!sender.tab?.id) {
      sendResponse({ success: false, error: '无效的标签页ID' });
      return;
    }

    const currentTabId = sender.tab.id;
    let action = 'postContentReceived';
    if (type === 'comment') {
      action = 'commentContentReceived';
    }
    if (type === 'reply') {
      action = 'replyContentReceived';
    }

    // 定义发送消息的函数
    const sendMessageToSidePanel = () => {
      chrome.runtime
        .sendMessage({
          action: action,
          data: data,
        })
        .then(() => {
          sendResponse({ success: true, message: '内容收集事件已处理' });
        })
        .catch((error) => {
          console.error('转发消息失败:', error);
          sendResponse({ success: false, error: error.message });
        });
    };

    // 检查 side panel 是否已经在运行
    if (sidePanelStatus.isRunning && sidePanelStatus.port) {
      console.log('Side panel 已在运行，直接发送消息');
      // 直接发送消息，无需延迟
      sendMessageToSidePanel();
    } else {
      console.log('Side panel 未运行，需要先打开');
      // 需要先打开 side panel，然后发送消息
      openSidePanel(currentTabId, () => {
        // 侧边栏打开成功后，延迟发送消息等待初始化完成
        setTimeout(() => {
          sendMessageToSidePanel();
        }, 500);
      });
    }
  } catch (error) {
    console.error('处理内容收集失败:', error);
    sendResponse({
      success: false,
      error: (error as Error).message,
    });
  }
}

// 处理应用内容到页面
async function handleApplyContentToPage(
  data: any,
  sendResponse: (response: any) => void
): Promise<void> {
  try {
    console.log('Service Worker: 转发内容应用请求到content script:', data);

    // 获取当前活动标签页
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });

    if (!tab.id) {
      sendResponse({ success: false, error: '无效的标签页ID' });
      return;
    }

    // 确保数据包含必要的字段
    if (!data.title && !data.content) {
      sendResponse({ success: false, error: '缺少标题或内容数据' });
      return;
    }

    // 检查是否是小红书页面
    if (!tab.url || !isXiaohongshuPage(tab.url)) {
      console.log('当前页面不是小红书页面，无法应用内容');
      sendResponse({
        success: false,
        error: '请在小红书页面上使用此功能。当前页面：' + (tab.url || '未知'),
      });
      return;
    }

    // 确保 Content Script 已注入
    const isInjected = await ensureContentScriptInjected(tab.id, tab.url);
    if (!isInjected) {
      sendResponse({
        success: false,
        error: '无法与页面建立连接。请刷新页面后重试，或确保您在小红书的发布页面或探索页面上。',
      });
      return;
    }

    // 发送消息到content script应用内容 (只转发，不存储)
    try {
      const response = await chrome.tabs.sendMessage(tab.id, {
        action: 'applyEditedContent',
        data: {
          title: data.title || '',
          content: data.content || '',
          messageId: data.messageId,
          timestamp: data.timestamp,
        },
      });

      console.log('Service Worker: Content script响应:', response);

      sendResponse({
        success: response?.success || false,
        message: response?.message || '内容应用状态未知',
        error: response?.error,
      });
    } catch (sendError) {
      console.error('Service Worker: 发送消息到 Content Script 失败:', sendError);
      // 清除已注入标记，下次重试
      injectedTabs.delete(tab.id);
      sendResponse({
        success: false,
        error: '与页面通信失败。请刷新页面后重试。错误信息：' + (sendError as Error).message,
      });
    }
  } catch (error) {
    console.error('Service Worker: 应用内容到页面失败:', error);
    sendResponse({
      success: false,
      error: (error as Error).message,
    });
  }
}

// 处理应用评论到页面
async function handleApplyCommentToPage(
  data: any,
  sendResponse: (response: any) => void
): Promise<void> {
  try {
    console.log('Service Worker: 转发评论应用请求到content script:', data);

    // 获取当前活动标签页
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });

    if (!tab.id) {
      sendResponse({ success: false, error: '无效的标签页ID' });
      return;
    }

    // 确保数据包含必要的字段
    if (!data.content) {
      sendResponse({ success: false, error: '缺少评论内容数据' });
      return;
    }

    // 检查是否是小红书页面
    if (!tab.url || !isXiaohongshuPage(tab.url)) {
      console.log('当前页面不是小红书页面，无法应用评论');
      sendResponse({
        success: false,
        error: '请在小红书页面上使用此功能。当前页面：' + (tab.url || '未知'),
      });
      return;
    }

    // 确保 Content Script 已注入
    const isInjected = await ensureContentScriptInjected(tab.id, tab.url);
    if (!isInjected) {
      sendResponse({
        success: false,
        error: '无法与页面建立连接。请刷新页面后重试，或确保您在小红书的发布页面或探索页面上。',
      });
      return;
    }

    // 发送消息到content script应用评论 (只转发，不存储)
    try {
      const response = await chrome.tabs.sendMessage(tab.id, {
        action: 'applyCommentContent',
        data: {
          content: data.content || '',
          messageId: data.messageId,
          timestamp: data.timestamp,
        },
      });

      console.log('Service Worker: Content script响应:', response);

      sendResponse({
        success: response?.success || false,
        message: response?.message || '评论应用状态未知',
        error: response?.error,
      });
    } catch (sendError) {
      console.error('Service Worker: 发送消息到 Content Script 失败:', sendError);
      // 清除已注入标记，下次重试
      injectedTabs.delete(tab.id);
      sendResponse({
        success: false,
        error: '与页面通信失败。请刷新页面后重试。错误信息：' + (sendError as Error).message,
      });
    }
  } catch (error) {
    console.error('Service Worker: 应用评论到页面失败:', error);
    sendResponse({
      success: false,
      error: (error as Error).message,
    });
  }
}

// 检查是否为小红书页面
function isXiaohongshuPage(url: string): boolean {
  return /^https:\/\/.*\.xiaohongshu\.com\/.*$/.test(url);
}

// 检查是否为发布页面（可以应用标题和内容的页面）
function isPublishPage(url: string): boolean {
  // 发布页面：https://creator.xiaohongshu.com/publish/*
  return /^https:\/\/creator\.xiaohongshu\.com\/publish\/.*$/.test(url);
}

// 检查是否为笔记详情页（可以应用评论的页面）
function isNoteDetailPage(url: string): boolean {
  // 笔记详情页：https://www.xiaohongshu.com/explore/[note-id]
  // 或者其他笔记详情页面
  return /^https:\/\/www\.xiaohongshu\.com\/explore\/[^/]+$/.test(url) ||
         /^https:\/\/www\.xiaohongshu\.com\/discovery\/item\/[^/]+$/.test(url);
}

// 获取页面类型描述
function getPageTypeDescription(url: string): string {
  if (isPublishPage(url)) {
    return '发布页面（支持应用标题和内容）';
  }
  if (isNoteDetailPage(url)) {
    return '笔记详情页（支持应用评论）';
  }
  if (url.includes('xiaohongshu.com/explore')) {
    return '探索页面（浏览页面，不支持直接应用内容）';
  }
  return '其他页面';
}

// 打开侧边栏
function openSidePanel(tabId: number, callback?: () => void): void {
  chrome.sidePanel.open(
    {
      tabId: tabId,
    },
    () => {
      console.log('侧边栏已成功打开');
      if (callback) {
        callback();
      }
    }
  );
}
