import React from 'react';
import { useTheme } from '../services/ThemeContext';
import { useHistory } from '../services/HistoryContext';
import redNoteIcon from '../assets/redNote_icon.svg';
import settingIcon from '../assets/setting_icon.svg';

interface HeaderProps {
  onSettingsClick?: () => void;
  onHistoryClick?: () => void;
  onTemplateClick?: () => void;
  onBatchClick?: () => void;
  onAnalyticsClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSettingsClick,
  onHistoryClick,
  onTemplateClick,
  onBatchClick,
  onAnalyticsClick,
}) => {
  const { isDark, mode } = useTheme();
  const history = useHistory();
  const hasHistory = history.length > 0;

  return (
    <div className={`flex flex-col border-b ${
      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-center justify-between px-3 py-2">
        <div className="flex items-center gap-1.5">
          <img className="w-10 h-10" src={redNoteIcon} alt="red note icon" />
          <div className={`pt-1 ${isDark ? 'text-slate-200' : 'text-gray-700'}`}>
            <span className="text-sm font-medium">AI小帮手</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {onHistoryClick && (
            <button
              onClick={onHistoryClick}
              className={`relative p-1.5 rounded-lg transition-colors
                ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-gray-500'}`}
              title="历史记录"
              aria-label="Open history"
            >
              <span className="text-base">📚</span>
              {hasHistory && (
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-xhs-red text-white text-[8px] rounded-full flex items-center justify-center font-medium">
                  {Math.min(history.length, 99)}
                </span>
              )}
            </button>
          )}

          {onTemplateClick && (
            <button
              onClick={onTemplateClick}
              className={`p-1.5 rounded-lg transition-colors
                ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-gray-500'}`}
              title="风格模板"
              aria-label="Open templates"
            >
              <span className="text-base">🎨</span>
            </button>
          )}

          {onBatchClick && (
            <button
              onClick={onBatchClick}
              className={`p-1.5 rounded-lg transition-colors
                ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-gray-500'}`}
              title="批量生成"
              aria-label="Open batch generation"
            >
              <span className="text-base">🔄</span>
            </button>
          )}

          {onAnalyticsClick && (
            <button
              onClick={onAnalyticsClick}
              className={`p-1.5 rounded-lg transition-colors
                ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-gray-500'}`}
              title="数据分析"
              aria-label="Open analytics"
            >
              <span className="text-base">📈</span>
            </button>
          )}

          {onSettingsClick && (
            <button
              onClick={onSettingsClick}
              className={`p-1.5 rounded-lg transition-colors
                ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-gray-100 text-gray-500'}`}
              title="设置"
              aria-label="Open settings"
            >
              <img className="w-4 h-4" src={settingIcon} alt="settings icon" />
            </button>
          )}
        </div>
      </div>

      <div className={`flex gap-1 px-3 pb-2 overflow-x-auto`}>
        {onHistoryClick && (
          <button
            onClick={onHistoryClick}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap
              ${isDark
                ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            📚 历史
          </button>
        )}
        {onTemplateClick && (
          <button
            onClick={onTemplateClick}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap
              ${isDark
                ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            🎨 模板
          </button>
        )}
        {onBatchClick && (
          <button
            onClick={onBatchClick}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap
              ${isDark
                ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            🔄 批量
          </button>
        )}
        {onAnalyticsClick && (
          <button
            onClick={onAnalyticsClick}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap
              ${isDark
                ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            📈 分析
          </button>
        )}
      </div>
    </div>
  );
};
