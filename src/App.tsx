import { useState, useEffect, useCallback } from 'react';
import { Layout, TabContent } from './components/Layout';
import { ChatInterface } from './components/ChatInterface';
import { SettingsPanel } from './components/SettingsPanel';
import { HistoryPanel } from './components/HistoryPanel';
import { TemplatePanel } from './components/TemplatePanel';
import { BatchPanel } from './components/BatchPanel';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import type { TabType } from './components/Layout';
import { MessagesProvider } from './services/MessageContext';
import { AIConfigProvider } from './services/AIConfigContext';
import { ThemeProvider, useTheme, useThemeDispatch } from './services/ThemeContext';
import { HistoryProvider, useHistoryDispatch } from './services/HistoryContext';
import { TemplateProvider, useTemplates, useTemplatesDispatch } from './services/TemplateContext';
import { useMessages, useMessagesDispatch } from './services/messageHooks';
import { type MessageSource, type ChatMessage, type AiGeneratedPostContent, type AiGeneratedCommentContent } from './services/messageTypes';
import type { HistoryItem, ContentCategory } from './types/historyTypes';
import type { Template } from './types/templateTypes';
import type { ContentAnalysis } from './types/analyticsTypes';
import { analyzeContent } from './types/analyticsTypes';
import { generateTags, type GeneratedTag } from './services/TagService';

interface AppContentProps {
  onShowSettings: () => void;
  onShowHistory: () => void;
  onShowTemplates: () => void;
  onShowBatch: () => void;
  onShowAnalytics: () => void;
}

function AppContent({
  onShowSettings,
  onShowHistory,
  onShowTemplates,
  onShowBatch,
  onShowAnalytics,
}: AppContentProps) {
  const messages = useMessages();
  const messageDispatch = useMessagesDispatch();
  const historyDispatch = useHistoryDispatch();
  const templatesDispatch = useTemplatesDispatch();
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<ContentAnalysis | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  useEffect(() => {
    const port = chrome.runtime.connect({ name: 'sidepanel' });
    console.log('已与 service worker 建立连接');

    const messageListener = (message: any, _sender: any, sendResponse: any) => {
      if (message.action === 'postContentReceived') {
        console.log('收到post内容收集:', message.data);
        if (messageDispatch) {
          messageDispatch({
            type: 'clearAdd',
            data: {
              id: message.data.timestamp,
              type: 'collected',
              messageSource: 'post',
              sender: 'user',
              timestamp: new Date(message.data.timestamp),
              collectedData: message.data.content,
            },
          });
        }
      } else if (message.action === 'commentContentReceived') {
        console.log('收到comment内容收集:', message.data);
        if (messageDispatch) {
          messageDispatch({
            type: 'clearAdd',
            data: {
              id: message.data.timestamp,
              type: 'collected',
              messageSource: 'comment',
              sender: 'user',
              timestamp: new Date(message.data.timestamp),
              collectedData: message.data.content,
            },
          });
        }
        sendResponse({ success: true });
      }
    };

    chrome.runtime.onMessage.addListener(messageListener);

    return () => {
      port.disconnect();
      console.log('已断开与 service worker 的连接');
      chrome.runtime.onMessage.removeListener(messageListener);
    };
  }, [messageDispatch]);

  const saveToHistory = useCallback(
    (message: ChatMessage) => {
      if (message.type !== 'result' || !historyDispatch) return;

      let category: ContentCategory = 'post';
      let title = '';
      let content = '';
      let tags: string[] = [];

      if (message.messageSource === 'post' && message.generatedPostData) {
        category = 'post';
        title = message.generatedPostData.title;
        content = message.generatedPostData.content;
        tags = generateTags(title, content, 5).map((t) => t.tag);
      } else if (message.messageSource === 'comment' && message.generatedCommentData) {
        category = 'comment';
        content = message.generatedCommentData.content;
      }

      const historyItem: HistoryItem = {
        id: `history-${Date.now()}`,
        type: category,
        messageSource: message.messageSource || 'post',
        title: title || undefined,
        content,
        tags,
        createdAt: new Date(),
        usedCount: 0,
        isFavorite: false,
      };

      historyDispatch({ type: 'add', data: historyItem });

      const analysis = analyzeContent(title, content);
      setCurrentAnalysis(analysis);
    },
    [historyDispatch]
  );

  useEffect(() => {
    const resultMessages = messages.filter((m) => m.type === 'result');
    if (resultMessages.length > 0) {
      const latestResult = resultMessages[resultMessages.length - 1];
      saveToHistory(latestResult);
    }
  }, [messages, saveToHistory]);

  const handleReuseHistoryItem = (item: HistoryItem) => {
    if (!messageDispatch) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      type: 'user',
      sender: 'user',
      messageSource: item.messageSource,
      timestamp: new Date(),
      userMessage: {
        content: `请基于以下内容重新生成一个类似的文案：\n标题：${item.title || ''}\n内容：${item.content}`,
      },
    };

    messageDispatch({ type: 'add', data: userMessage });
    onShowHistory();
  };

  const handleApplyHistoryItem = async (item: HistoryItem) => {
    if (item.type === 'post' && item.title) {
      await chrome.runtime.sendMessage({
        action: 'applyContentToPage',
        data: {
          title: item.title,
          content: item.content,
          timestamp: new Date().toISOString(),
        },
      });
    } else if (item.type === 'comment') {
      await chrome.runtime.sendMessage({
        action: 'applyCommentToPage',
        data: {
          content: item.content,
          timestamp: new Date().toISOString(),
        },
      });
    }
    onShowHistory();
  };

  const handleSelectTemplate = (template: Template) => {
    setSelectedTemplate(template);
    if (templatesDispatch) {
      templatesDispatch({ type: 'incrementUsage', id: template.id });
    }
    onShowTemplates();
  };

  const handleApplyBatchItem = async (item: { title?: string; content: string }) => {
    if (item.title) {
      await chrome.runtime.sendMessage({
        action: 'applyContentToPage',
        data: {
          title: item.title,
          content: item.content,
          timestamp: new Date().toISOString(),
        },
      });
    } else {
      await chrome.runtime.sendMessage({
        action: 'applyCommentToPage',
        data: {
          content: item.content,
          timestamp: new Date().toISOString(),
        },
      });
    }
    onShowBatch();
  };

  return (
    <Layout
      onSettingsClick={onShowSettings}
      onHistoryClick={onShowHistory}
      onTemplateClick={onShowTemplates}
      onBatchClick={onShowBatch}
      onAnalyticsClick={() => {
        const resultMessages = messages.filter((m) => m.type === 'result' && m.messageSource === 'post');
        const latestPostMessage = resultMessages.length > 0 ? resultMessages[resultMessages.length - 1] : null;
        if (latestPostMessage?.generatedPostData) {
          const analysis = analyzeContent(
            latestPostMessage.generatedPostData.title,
            latestPostMessage.generatedPostData.content
          );
          setCurrentAnalysis(analysis);
        }
        onShowAnalytics();
      }}
    >
      <ChatInterface />
    </Layout>
  );
}

function AppWithProviders() {
  const [showSettings, setShowSettings] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showBatch, setShowBatch] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<ContentAnalysis | null>(null);

  return (
    <>
      <AppContent
        onShowSettings={() => setShowSettings(true)}
        onShowHistory={() => setShowHistory(true)}
        onShowTemplates={() => setShowTemplates(true)}
        onShowBatch={() => setShowBatch(true)}
        onShowAnalytics={() => setShowAnalytics(true)}
      />

      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}

      {showHistory && (
        <HistoryPanel
          onClose={() => setShowHistory(false)}
          onReuse={(item) => {
            console.log('复用历史项:', item);
            setShowHistory(false);
          }}
          onApply={(item) => {
            console.log('应用历史项:', item);
            setShowHistory(false);
          }}
        />
      )}

      {showTemplates && (
        <TemplatePanel
          onClose={() => setShowTemplates(false)}
          onSelect={(template) => {
            console.log('选择模板:', template);
            setShowTemplates(false);
          }}
        />
      )}

      {showBatch && (
        <BatchPanel
          onClose={() => setShowBatch(false)}
          onApply={(item) => {
            console.log('应用批量生成项:', item);
            setShowBatch(false);
          }}
          onSave={(item) => {
            console.log('保存批量生成项:', item);
          }}
        />
      )}

      {showAnalytics && (
        <AnalyticsPanel
          onClose={() => setShowAnalytics(false)}
          title={''}
          content={''}
        />
      )}
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <MessagesProvider>
        <AIConfigProvider>
          <HistoryProvider>
            <TemplateProvider>
              <AppWithProviders />
            </TemplateProvider>
          </HistoryProvider>
        </AIConfigProvider>
      </MessagesProvider>
    </ThemeProvider>
  );
}

export default App;
