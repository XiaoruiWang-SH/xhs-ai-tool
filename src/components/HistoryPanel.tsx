import React, { useState, useMemo } from 'react';
import { useHistory, useHistoryDispatch } from '../services/HistoryContext';
import type { HistoryItem, ContentCategory } from '../types/historyTypes';
import { useTheme } from '../services/ThemeContext';

interface HistoryPanelProps {
  onClose: () => void;
  onReuse?: (item: HistoryItem) => void;
  onApply?: (item: HistoryItem) => void;
}

const categoryLabels: Record<ContentCategory, string> = {
  all: '全部',
  post: '文案',
  comment: '评论',
  title: '标题',
};

const typeIcons: Record<string, string> = {
  post: '📝',
  comment: '💬',
  title: '🏷️',
};

const HistoryCard: React.FC<{
  item: HistoryItem;
  onReuse?: (item: HistoryItem) => void;
  onApply?: (item: HistoryItem) => void;
}> = ({ item, onReuse, onApply }) => {
  const { isDark } = useTheme();
  const historyDispatch = useHistoryDispatch();
  const [showActions, setShowActions] = useState(false);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (historyDispatch) {
      historyDispatch({ type: 'toggleFavorite', id: item.id });
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (historyDispatch) {
      historyDispatch({ type: 'delete', id: item.id });
    }
  };

  const handleReuse = (e: React.MouseEvent) => {
    e.stopPropagation();
    onReuse?.(item);
  };

  const handleApply = (e: React.MouseEvent) => {
    e.stopPropagation();
    onApply?.(item);
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - new Date(date).getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return '刚刚';
    if (diffMins < 60) return `${diffMins}分钟前`;
    if (diffHours < 24) return `${diffHours}小时前`;
    if (diffDays < 7) return `${diffDays}天前`;
    return new Date(date).toLocaleDateString('zh-CN');
  };

  return (
    <div
      className={`relative p-3 rounded-lg border mb-2 transition-all duration-200 cursor-pointer
        ${isDark 
          ? 'bg-slate-800 border-slate-700 hover:border-slate-600' 
          : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm'
        }`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{typeIcons[item.type] || '📄'}</span>
          <span className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
            {categoryLabels[item.type as ContentCategory] || '文案'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
            {formatDate(item.createdAt)}
          </span>
          {item.isFavorite && <span className="text-yellow-500">⭐</span>}
        </div>
      </div>

      {item.title && (
        <div className={`text-sm font-medium mb-1 ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
          {item.title}
        </div>
      )}

      <div className={`text-sm line-clamp-2 mb-2 ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>
        {item.content.length > 100 ? item.content.substring(0, 100) + '...' : item.content}
      </div>

      {item.tags && item.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {item.tags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              className={`text-xs px-2 py-0.5 rounded-full ${
                isDark ? 'bg-slate-700 text-slate-300' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {tag}
            </span>
          ))}
          {item.tags.length > 3 && (
            <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
              +{item.tags.length - 3}
            </span>
          )}
        </div>
      )}

      <div className={`flex items-center gap-1 mt-2 pt-2 border-t ${
        isDark ? 'border-slate-700' : 'border-gray-100'
      } ${showActions ? 'opacity-100' : 'opacity-70'} transition-opacity duration-200`}>
        <button
          onClick={handleToggleFavorite}
          className={`flex items-center gap-1 text-xs px-2 py-1 rounded transition-colors
            ${item.isFavorite 
              ? 'text-yellow-600 bg-yellow-50' 
              : isDark 
                ? 'text-slate-400 hover:text-slate-300 hover:bg-slate-700' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
        >
          {item.isFavorite ? '⭐' : '☆'} 收藏
        </button>
        <button
          onClick={handleReuse}
          className={`flex items-center gap-1 text-xs px-2 py-1 rounded transition-colors
            ${isDark 
              ? 'text-blue-400 hover:text-blue-300 hover:bg-blue-900/30' 
              : 'text-blue-600 hover:text-blue-700 hover:bg-blue-50'
            }`}
        >
          🔄 复用
        </button>
        {onApply && (
          <button
            onClick={handleApply}
            className={`flex items-center gap-1 text-xs px-2 py-1 rounded transition-colors
              ${isDark 
                ? 'text-green-400 hover:text-green-300 hover:bg-green-900/30' 
                : 'text-green-600 hover:text-green-700 hover:bg-green-50'
              }`}
          >
            📋 应用
          </button>
        )}
        <button
          onClick={handleDelete}
          className={`flex items-center gap-1 text-xs px-2 py-1 rounded transition-colors ml-auto
            ${isDark 
              ? 'text-red-400 hover:text-red-300 hover:bg-red-900/30' 
              : 'text-red-600 hover:text-red-700 hover:bg-red-50'
            }`}
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ onClose, onReuse, onApply }) => {
  const { isDark } = useTheme();
  const history = useHistory();
  const historyDispatch = useHistoryDispatch();
  const [selectedCategory, setSelectedCategory] = useState<ContentCategory>('all');
  const [showFavorites, setShowFavorites] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHistory = useMemo(() => {
    let result = history;

    if (selectedCategory !== 'all') {
      result = result.filter((item) => item.type === selectedCategory);
    }

    if (showFavorites) {
      result = result.filter((item) => item.isFavorite);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (item) =>
          item.title?.toLowerCase().includes(query) ||
          item.content.toLowerCase().includes(query) ||
          item.tags?.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return result;
  }, [history, selectedCategory, showFavorites, searchQuery]);

  const groupedHistory = useMemo(() => {
    const groups: Record<string, HistoryItem[]> = {};

    filteredHistory.forEach((item) => {
      const date = new Date(item.createdAt);
      const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(item);
    });

    return Object.entries(groups)
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([date, items]) => ({
        date,
        items: items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
      }));
  }, [filteredHistory]);

  const formatGroupDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

    if (dateStr === today) return '今天';
    if (dateStr === yesterdayStr) return '昨天';
    
    return date.toLocaleDateString('zh-CN', {
      month: 'long',
      day: 'numeric',
      weekday: 'short',
    });
  };

  const handleClearAll = () => {
    if (window.confirm('确定要清空所有历史记录吗？')) {
      if (historyDispatch) {
        historyDispatch({ type: 'clear', category: selectedCategory });
      }
    }
  };

  return (
    <div className={`fixed inset-0 z-50 flex ${isDark ? 'bg-black/80' : 'bg-black/60'}`}>
      <div
        className={`absolute right-0 top-0 h-full w-80 max-w-full flex flex-col shadow-2xl transition-transform duration-300
          ${isDark ? 'bg-slate-900' : 'bg-white'}`}
      >
        <div className={`flex items-center justify-between p-4 border-b ${
          isDark ? 'border-slate-800' : 'border-gray-200'
        }`}>
          <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            📚 历史记录
          </h2>
          <button
            onClick={onClose}
            className={`p-1 rounded-full transition-colors ${
              isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-gray-500'
            }`}
          >
            ✕
          </button>
        </div>

        <div className={`p-3 border-b ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
          <div className="relative mb-3">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="搜索历史记录..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-1
                ${isDark 
                  ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:ring-xhs-red focus:border-xhs-red' 
                  : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-xhs-red focus:border-xhs-red'
                }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 mb-2">
            <div className="flex flex-wrap gap-1">
              {(Object.keys(categoryLabels) as ContentCategory[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-colors
                    ${selectedCategory === cat
                      ? 'bg-xhs-red text-white'
                      : isDark
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                >
                  {categoryLabels[cat]}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowFavorites(!showFavorites)}
              className={`flex items-center gap-1 text-xs px-3 py-1 rounded-full transition-colors
                ${showFavorites
                  ? 'bg-yellow-100 text-yellow-700'
                  : isDark
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              {showFavorites ? '⭐' : '☆'} 仅收藏
            </button>
            {history.length > 0 && (
              <button
                onClick={handleClearAll}
                className={`text-xs px-3 py-1 rounded-full transition-colors
                  ${isDark
                    ? 'text-red-400 hover:bg-red-900/30'
                    : 'text-red-600 hover:bg-red-50'
                  }`}
              >
                清空全部
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {groupedHistory.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-8">
              <div className="text-6xl mb-4">📭</div>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                {searchQuery ? '没有找到匹配的历史记录' : '暂无历史记录'}
              </p>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
                生成的文案会自动保存到这里
              </p>
            </div>
          ) : (
            groupedHistory.map((group) => (
              <div key={group.date} className="mb-4">
                <div className={`text-xs font-medium mb-2 sticky top-0 z-10 py-1
                  ${isDark ? 'text-slate-400 bg-slate-900' : 'text-gray-500 bg-white'}`}>
                  {formatGroupDate(group.date)}
                  <span className={`ml-2 ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
                    ({group.items.length}条)
                  </span>
                </div>
                {group.items.map((item) => (
                  <HistoryCard
                    key={item.id}
                    item={item}
                    onReuse={onReuse}
                    onApply={onApply}
                  />
                ))}
              </div>
            ))
          )}
        </div>

        <div className={`p-3 border-t ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
          <p className={`text-xs text-center ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
            共 {history.length} 条历史记录，最多保存 100 条
          </p>
        </div>
      </div>

      <div className="flex-1" onClick={onClose} />
    </div>
  );
};
