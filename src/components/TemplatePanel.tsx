import React, { useState, useMemo } from 'react';
import { useTemplates, useTemplatesDispatch } from '../services/TemplateContext';
import type { Template, TemplateStyle } from '../types/templateTypes';
import { useTheme } from '../services/ThemeContext';

interface TemplatePanelProps {
  onClose: () => void;
  onSelect?: (template: Template) => void;
}

const styleLabels: Record<TemplateStyle, string> = {
  gentle: '温柔治愈',
  advanced: '高级感',
  funny: '搞笑幽默',
  practical: '干货实用',
  review: '测评体验',
  emotional: '情感共鸣',
  professional: '专业严谨',
  cute: '可爱萌系',
};

const CreateTemplateModal: React.FC<{
  onClose: () => void;
  onCreate: (template: Omit<Template, 'id' | 'source' | 'usageCount' | 'createdAt' | 'isFavorite'>) => void;
}> = ({ onClose, onCreate }) => {
  const { isDark } = useTheme();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('');
  const [userPrompt, setUserPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<TemplateStyle>('gentle');

  const handleSubmit = () => {
    if (!name.trim() || !systemPrompt.trim()) return;
    
    onCreate({
      name: name.trim(),
      description: description.trim(),
      style: selectedStyle,
      messageSource: 'post',
      systemPrompt: systemPrompt.trim(),
      userPrompt: userPrompt.trim() || undefined,
      icon: '✨',
      color: 'text-purple-500 bg-purple-50 border-purple-200',
      tags: ['自定义'],
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className={`w-full max-w-md mx-4 rounded-xl shadow-2xl ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
        <div className={`flex items-center justify-between p-4 border-b ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
          <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            创建自定义模板
          </h3>
          <button
            onClick={onClose}
            className={`p-1 rounded-full ${isDark ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-gray-100 text-gray-500'}`}
          >
            ✕
          </button>
        </div>

        <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
              模板名称
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：我的专属文案风格"
              className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-1 focus:ring-xhs-red
                ${isDark 
                  ? 'bg-slate-900 border-slate-600 text-white placeholder-slate-500' 
                  : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
              描述
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="简短描述这个模板的用途"
              className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-1 focus:ring-xhs-red
                ${isDark 
                  ? 'bg-slate-900 border-slate-600 text-white placeholder-slate-500' 
                  : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
              风格类型
            </label>
            <select
              value={selectedStyle}
              onChange={(e) => setSelectedStyle(e.target.value as TemplateStyle)}
              className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-1 focus:ring-xhs-red
                ${isDark 
                  ? 'bg-slate-900 border-slate-600 text-white' 
                  : 'bg-gray-50 border-gray-300 text-gray-900'
                }`}
            >
              {Object.entries(styleLabels).map(([style, label]) => (
                <option key={style} value={style}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
              系统提示词（AI 角色设定）
            </label>
            <textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              placeholder="例如：你是一个专业的美食博主，请用轻松有趣的语气分享美食体验..."
              rows={4}
              className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-1 focus:ring-xhs-red resize-none
                ${isDark 
                  ? 'bg-slate-900 border-slate-600 text-white placeholder-slate-500' 
                  : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>
              默认用户提示词（可选）
            </label>
            <textarea
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="每次使用时默认添加的提示词，例如：请帮我写一篇关于..."
              rows={2}
              className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-1 focus:ring-xhs-red resize-none
                ${isDark 
                  ? 'bg-slate-900 border-slate-600 text-white placeholder-slate-500' 
                  : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
            />
          </div>
        </div>

        <div className={`flex justify-end gap-2 p-4 border-t ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
          <button
            onClick={onClose}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors
              ${isDark 
                ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!name.trim() || !systemPrompt.trim()}
            className="px-4 py-2 text-sm font-medium text-white bg-xhs-red rounded-lg hover:bg-xhs-red-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            创建
          </button>
        </div>
      </div>
    </div>
  );
};

const TemplateCard: React.FC<{
  template: Template;
  onSelect?: (template: Template) => void;
  onEdit?: (template: Template) => void;
  onDelete?: (template: Template) => void;
}> = ({ template, onSelect, onEdit, onDelete }) => {
  const { isDark } = useTheme();
  const templatesDispatch = useTemplatesDispatch();
  const [showMenu, setShowMenu] = useState(false);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (templatesDispatch) {
      templatesDispatch({ type: 'toggleFavorite', id: template.id });
    }
  };

  return (
    <div
      className={`relative p-3 rounded-lg border cursor-pointer transition-all duration-200
        ${isDark 
          ? 'bg-slate-800 border-slate-700 hover:border-slate-600 hover:bg-slate-750' 
          : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm'
        }`}
      onClick={() => onSelect?.(template)}
      onMouseEnter={() => setShowMenu(true)}
      onMouseLeave={() => setShowMenu(false)}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{template.icon}</span>
          <div>
            <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {template.name}
            </span>
            <div className="flex items-center gap-1 mt-0.5">
              <span className={`text-xs px-1.5 py-0.5 rounded ${
                template.source === 'builtin'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-purple-100 text-purple-700'
              }`}>
                {template.source === 'builtin' ? '内置' : '自定义'}
              </span>
              <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
                {styleLabels[template.style]}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={handleToggleFavorite}
          className={`p-1 rounded transition-colors ${
            template.isFavorite
              ? 'text-yellow-500'
              : isDark ? 'text-slate-500 hover:text-slate-400' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          {template.isFavorite ? '⭐' : '☆'}
        </button>
      </div>

      <p className={`text-xs mb-2 line-clamp-2 ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
        {template.description}
      </p>

      {template.tags && template.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {template.tags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              className={`text-xs px-1.5 py-0.5 rounded-full ${
                isDark ? 'bg-slate-700 text-slate-300' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className={`flex items-center justify-between mt-2 pt-2 border-t ${
        isDark ? 'border-slate-700' : 'border-gray-100'
      }`}>
        <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
          使用 {template.usageCount} 次
        </span>

        {template.source === 'custom' && showMenu && (
          <div className="flex gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.(template);
              }}
              className={`text-xs px-2 py-0.5 rounded transition-colors
                ${isDark 
                  ? 'text-slate-400 hover:text-slate-300 hover:bg-slate-700' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
            >
              编辑
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (window.confirm('确定要删除这个模板吗？')) {
                  onDelete?.(template);
                }
              }}
              className={`text-xs px-2 py-0.5 rounded transition-colors
                ${isDark 
                  ? 'text-red-400 hover:text-red-300 hover:bg-red-900/30' 
                  : 'text-red-600 hover:text-red-700 hover:bg-red-50'
                }`}
            >
              删除
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const TemplatePanel: React.FC<TemplatePanelProps> = ({ onClose, onSelect }) => {
  const { isDark } = useTheme();
  const templates = useTemplates();
  const templatesDispatch = useTemplatesDispatch();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<TemplateStyle | 'all'>('all');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = useMemo(() => {
    let result = templates;

    if (selectedStyle !== 'all') {
      result = result.filter((t) => t.style === selectedStyle);
    }

    if (showOnlyFavorites) {
      result = result.filter((t) => t.isFavorite);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query) ||
          t.tags?.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return result.sort((a, b) => {
      if (a.isFavorite !== b.isFavorite) return a.isFavorite ? -1 : 1;
      return b.usageCount - a.usageCount;
    });
  }, [templates, selectedStyle, showOnlyFavorites, searchQuery]);

  const handleCreateTemplate = (
    templateData: Omit<Template, 'id' | 'source' | 'usageCount' | 'createdAt' | 'isFavorite'>
  ) => {
    if (templatesDispatch) {
      const newTemplate: Template = {
        ...templateData,
        id: `custom-${Date.now()}`,
        source: 'custom',
        usageCount: 0,
        createdAt: new Date(),
        isFavorite: false,
      };
      templatesDispatch({ type: 'add', data: newTemplate });
    }
  };

  const handleDeleteTemplate = (template: Template) => {
    if (templatesDispatch && template.source === 'custom') {
      templatesDispatch({ type: 'delete', id: template.id });
    }
  };

  const handleSelectTemplate = (template: Template) => {
    if (templatesDispatch) {
      templatesDispatch({ type: 'incrementUsage', id: template.id });
    }
    onSelect?.(template);
    onClose();
  };

  return (
    <div className={`fixed inset-0 z-50 flex ${isDark ? 'bg-black/80' : 'bg-black/60'}`}>
      <div
        className={`absolute right-0 top-0 h-full w-80 max-w-full flex flex-col shadow-2xl
          ${isDark ? 'bg-slate-900' : 'bg-white'}`}
      >
        <div className={`flex items-center justify-between p-4 border-b ${
          isDark ? 'border-slate-800' : 'border-gray-200'
        }`}>
          <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            🎨 风格模板
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowCreateModal(true)}
              className="p-1.5 rounded-lg bg-xhs-red text-white text-sm hover:bg-xhs-red-hover transition-colors"
              title="创建自定义模板"
            >
              + 新建
            </button>
            <button
              onClick={onClose}
              className={`p-1 rounded-full transition-colors ${
                isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-gray-500'
              }`}
            >
              ✕
            </button>
          </div>
        </div>

        <div className={`p-3 border-b ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
          <div className="relative mb-3">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="搜索模板..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-1
                ${isDark 
                  ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:ring-xhs-red focus:border-xhs-red' 
                  : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-xhs-red focus:border-xhs-red'
                }`}
            />
          </div>

          <div className="flex flex-wrap gap-1 mb-2">
            <button
              onClick={() => setSelectedStyle('all')}
              className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors
                ${selectedStyle === 'all'
                  ? 'bg-xhs-red text-white'
                  : isDark
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              全部
            </button>
            {(Object.keys(styleLabels) as TemplateStyle[]).slice(0, 4).map((style) => (
              <button
                key={style}
                onClick={() => setSelectedStyle(style)}
                className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors
                  ${selectedStyle === style
                    ? 'bg-xhs-red text-white'
                    : isDark
                      ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                {styleLabels[style]}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
              className={`flex items-center gap-1 text-xs px-3 py-1 rounded-full transition-colors
                ${showOnlyFavorites
                  ? 'bg-yellow-100 text-yellow-700'
                  : isDark
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              {showOnlyFavorites ? '⭐' : '☆'} 仅收藏
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {filteredTemplates.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-8">
              <div className="text-6xl mb-4">🎨</div>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                {searchQuery ? '没有找到匹配的模板' : '暂无模板'}
              </p>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
                点击"新建"创建自定义模板
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredTemplates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onSelect={handleSelectTemplate}
                  onDelete={handleDeleteTemplate}
                />
              ))}
            </div>
          )}
        </div>

        <div className={`p-3 border-t ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
          <p className={`text-xs text-center ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
            共 {templates.length} 个模板（{templates.filter((t) => t.source === 'builtin').length} 内置 / {templates.filter((t) => t.source === 'custom').length} 自定义）
          </p>
        </div>
      </div>

      <div className="flex-1" onClick={onClose} />

      {showCreateModal && (
        <CreateTemplateModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateTemplate}
        />
      )}
    </div>
  );
};
