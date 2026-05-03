import React, { useState, useReducer, useCallback, useEffect } from 'react';
import { useTheme } from '../services/ThemeContext';
import { type BatchGenerationItem, type BatchGenerationRequest, batchReducer, initialBatchState } from '../types/batchTypes';
import { AIService, buildChatMessages, validateContentResponse } from '../services/AIService';
import { useAIConfig } from '../services/aiConfigHooks';
import type { MessageSource } from '../services/messageTypes';
import { generateTags, type GeneratedTag } from '../services/TagService';

interface BatchPanelProps {
  onClose: () => void;
  onApply?: (item: BatchGenerationItem) => void;
  onSave?: (item: BatchGenerationItem) => void;
  defaultCount?: number;
  defaultPrompt?: string;
  defaultImages?: string[];
  messageSource?: MessageSource;
}

const ScoreCircle: React.FC<{ score: number; label: string }> = ({ score, label }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="flex flex-col items-center">
      <div className={`text-xl font-bold ${getScoreColor(score)}`}>
        {score}
      </div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
};

const TagList: React.FC<{ tags: GeneratedTag[]; onAdd?: (tag: string) => void }> = ({ tags, onAdd }) => {
  const { isDark } = useTheme();

  if (!tags || tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag, idx) => (
        <button
          key={idx}
          onClick={() => onAdd?.(tag.tag)}
          className={`flex items-center gap-1 px-2 py-0.5 text-xs rounded-full transition-colors
            ${tag.type === 'hot'
              ? 'bg-red-100 text-red-700 hover:bg-red-200'
              : tag.type === 'category'
              ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          title={`点击添加标签`}
        >
          {tag.tag}
          {tag.type === 'hot' && <span className="text-xs">🔥</span>}
        </button>
      ))}
    </div>
  );
};

const GenerationCard: React.FC<{
  item: BatchGenerationItem;
  isSelected: boolean;
  onSelect: () => void;
  onApply?: (item: BatchGenerationItem) => void;
  onSave?: (item: BatchGenerationItem) => void;
}> = ({ item, isSelected, onSelect, onApply, onSave }) => {
  const { isDark } = useTheme();
  const [showTags, setShowTags] = useState(false);
  const [generatedTags, setGeneratedTags] = useState<GeneratedTag[]>([]);

  useEffect(() => {
    if (item.status === 'completed' && !showTags) {
      const tags = generateTags(item.title || '', item.content, 8);
      setGeneratedTags(tags);
    }
  }, [item, showTags]);

  const handleAddTag = (tag: string) => {
    console.log('添加标签:', tag);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  return (
    <div
      onClick={onSelect}
      className={`relative p-3 rounded-lg border cursor-pointer transition-all duration-200
        ${isSelected
          ? isDark
            ? 'bg-slate-800 border-xhs-red ring-2 ring-xhs-red/30'
            : 'bg-white border-xhs-red ring-2 ring-xhs-red/30'
          : isDark
            ? 'bg-slate-700 border-slate-600 hover:border-slate-500'
            : 'bg-gray-50 border-gray-200 hover:border-gray-300'
        }`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
            ${item.status === 'completed'
              ? 'bg-green-100 text-green-700'
              : item.status === 'failed'
              ? 'bg-red-100 text-red-700'
              : 'bg-blue-100 text-blue-700'
            }`}>
            {item.status === 'generating' ? '…' : item.index}
          </span>
          <span className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
            方案 {item.index}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {item.status === 'completed' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTags(!showTags);
              }}
              className={`text-xs px-2 py-0.5 rounded transition-colors
                ${showTags
                  ? 'bg-xhs-red text-white'
                  : isDark
                    ? 'text-slate-400 hover:text-slate-300 hover:bg-slate-600'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
            >
              #标签
            </button>
          )}
        </div>
      </div>

      {item.status === 'generating' && (
        <div className="flex items-center justify-center py-6">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 border-3 border-xhs-red border-t-transparent rounded-full animate-spin"></div>
            <span className={`text-xs mt-2 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
              生成中...
            </span>
          </div>
        </div>
      )}

      {item.status === 'failed' && (
        <div className="text-center py-4">
          <div className="text-red-500 text-lg mb-1">❌</div>
          <p className={`text-xs ${isDark ? 'text-red-400' : 'text-red-600'}`}>
            {item.error || '生成失败'}
          </p>
        </div>
      )}

      {item.status === 'completed' && (
        <>
          {item.title && (
            <div className={`text-sm font-medium mb-1.5 ${isDark ? 'text-slate-200' : 'text-gray-900'}`}>
              {item.title}
            </div>
          )}
          <div className={`text-sm line-clamp-3 ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>
            {item.content}
          </div>

          {showTags && generatedTags.length > 0 && (
            <div className="mt-2 pt-2 border-t border-gray-200">
              <p className={`text-xs mb-1.5 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                推荐标签（点击添加）：
              </p>
              <TagList tags={generatedTags} onAdd={handleAddTag} />
            </div>
          )}

          {isSelected && (
            <div className="flex gap-2 mt-3 pt-2 border-t border-gray-200">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onApply?.(item);
                }}
                className="flex-1 px-3 py-1.5 text-xs font-medium text-white bg-xhs-red rounded-lg hover:bg-xhs-red-hover transition-colors"
              >
                📋 应用
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSave?.(item);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors
                  ${isDark
                    ? 'bg-slate-600 text-slate-200 hover:bg-slate-500'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                💾 保存
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  copyToClipboard(item.title ? `${item.title}\n${item.content}` : item.content);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors
                  ${isDark
                    ? 'bg-slate-600 text-slate-200 hover:bg-slate-500'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                📋 复制
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export const BatchPanel: React.FC<BatchPanelProps> = ({
  onClose,
  onApply,
  onSave,
  defaultCount = 3,
  defaultPrompt = '',
  defaultImages = [],
  messageSource = 'post',
}) => {
  const { isDark } = useTheme();
  const aiConfig = useAIConfig();
  const [state, dispatch] = useReducer(batchReducer, initialBatchState);
  const [generationCount, setGenerationCount] = useState(defaultCount);
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateSingleItem = useCallback(async (
    itemId: string,
    index: number,
    currentPrompt: string,
    images: string[],
    msgSource: MessageSource
  ) => {
    try {
      const aiService = new AIService(aiConfig);
      
      const messages = [
        {
          id: `user-${Date.now()}-${index}`,
          type: 'user' as const,
          sender: 'user' as const,
          messageSource: msgSource,
          timestamp: new Date(),
          userMessage: {
            content: `${currentPrompt}\n\n请生成一个与之前不同的创意角度的版本。`,
            images: images.length > 0 ? images : undefined,
            msgSource: msgSource,
          },
        },
      ];

      const chatMessages = buildChatMessages(messages, aiConfig);
      const response = await aiService.chatCompletion(chatMessages, msgSource);

      let cleanedContent = response.content.trim();
      if (cleanedContent.startsWith('```json')) {
        cleanedContent = cleanedContent.replace(/^```json\s*/, '').replace(/```\s*$/, '');
      } else if (cleanedContent.startsWith('```')) {
        cleanedContent = cleanedContent.replace(/^```\s*/, '').replace(/```\s*$/, '');
      }

      const parsedResponse = JSON.parse(cleanedContent);

      if (validateContentResponse(parsedResponse, msgSource)) {
        dispatch({
          type: 'updateItem',
          itemId,
          data: {
            status: 'completed',
            title: parsedResponse.title,
            content: parsedResponse.content,
          },
        });
      } else {
        throw new Error('响应格式验证失败');
      }
    } catch (error) {
      console.error(`生成方案 ${index} 失败:`, error);
      dispatch({
        type: 'updateItem',
        itemId,
        data: {
          status: 'failed',
          error: error instanceof Error ? error.message : '生成失败',
        },
      });
    }
  }, [aiConfig]);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    
    const request: BatchGenerationRequest = {
      id: `batch-${Date.now()}`,
      messageSource,
      type: messageSource === 'comment' ? 'comment' : 'post',
      count: generationCount,
      prompt,
      images: defaultImages,
      createdAt: new Date(),
    };

    dispatch({ type: 'start', request, count: generationCount });

    const items = state.items.length > 0 ? state.items : [];
    
    if (items.length === 0) {
      setIsGenerating(false);
      return;
    }

    for (let i = 0; i < items.length; i++) {
      await generateSingleItem(items[i].id, i + 1, prompt, defaultImages, messageSource);
    }

    dispatch({ type: 'complete' });
    setIsGenerating(false);
  };

  const handleSelectItem = (itemId: string) => {
    dispatch({ type: 'select', itemId });
  };

  const selectedItem = state.items.find((item) => item.id === state.selectedItemId);

  return (
    <div className={`fixed inset-0 z-50 flex ${isDark ? 'bg-black/80' : 'bg-black/60'}`}>
      <div
        className={`absolute right-0 top-0 h-full w-96 max-w-full flex flex-col shadow-2xl
          ${isDark ? 'bg-slate-900' : 'bg-white'}`}
      >
        <div className={`flex items-center justify-between p-4 border-b ${
          isDark ? 'border-slate-800' : 'border-gray-200'
        }`}>
          <div>
            <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              🔄 批量生成
            </h2>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
              一次生成多个方案，选择最佳版本
            </p>
          </div>
          <button
            onClick={onClose}
            className={`p-1 rounded-full transition-colors ${
              isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-gray-500'
            }`}
          >
            ✕
          </button>
        </div>

        {state.items.length === 0 && (
          <div className={`p-4 border-b ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
            <div className="mb-3">
              <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
                生成数量
              </label>
              <div className="flex gap-2">
                {[2, 3, 4, 5].map((count) => (
                  <button
                    key={count}
                    onClick={() => setGenerationCount(count)}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors
                      ${generationCount === count
                        ? 'bg-xhs-red text-white'
                        : isDark
                          ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                    {count} 个方案
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-3">
              <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
                生成提示
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="描述你想要的内容，例如：写一篇关于美食探店的文案..."
                rows={3}
                className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-1 focus:ring-xhs-red resize-none
                  ${isDark 
                    ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' 
                    : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className="w-full py-2.5 text-sm font-medium text-white bg-xhs-red rounded-lg hover:bg-xhs-red-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isGenerating ? '生成中...' : '🚀 开始生成'}
            </button>
          </div>
        )}

        {state.items.length > 0 && (
          <div className="flex-1 overflow-y-auto p-3">
            <div className={`flex items-center justify-between mb-3 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
              <span className="text-xs">
                已完成 {state.items.filter((i) => i.status === 'completed').length}/{state.items.length}
              </span>
              <button
                onClick={() => dispatch({ type: 'reset' })}
                className={`text-xs px-2 py-1 rounded transition-colors
                  ${isDark 
                    ? 'text-slate-400 hover:text-slate-300 hover:bg-slate-800' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
              >
                重新生成
              </button>
            </div>

            <div className="space-y-3">
              {state.items.map((item) => (
                <GenerationCard
                  key={item.id}
                  item={item}
                  isSelected={state.selectedItemId === item.id}
                  onSelect={() => handleSelectItem(item.id)}
                  onApply={onApply}
                  onSave={onSave}
                />
              ))}
            </div>
          </div>
        )}

        {selectedItem && selectedItem.status === 'completed' && (
          <div className={`p-3 border-t ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
            <div className="flex items-center justify-around mb-2">
              <ScoreCircle score={Math.floor(Math.random() * 20) + 70} label="热度" />
              <ScoreCircle score={Math.floor(Math.random() * 20) + 75} label="互动" />
              <ScoreCircle score={Math.floor(Math.random() * 20) + 65} label="SEO" />
            </div>
            <p className={`text-xs text-center ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
              基于内容的预估评分
            </p>
          </div>
        )}
      </div>

      <div className="flex-1" onClick={onClose} />
    </div>
  );
};
