import React, { useState, useEffect, memo } from 'react';
import { useAIConfig, useAIConfigDispatch } from '../services/aiConfigHooks';
import { useTheme, useThemeDispatch } from '../services/ThemeContext';
import type { ThemeMode } from '../types/themeTypes';

export interface AIConfig {
  provider: 'chatgpt' | 'claude' | 'gemini' | 'qwen' | 'kimi';
  apiKey: string;
}

interface SettingsPanelProps {
  onClose: () => void;
}

const themeModeLabels: Record<ThemeMode, { label: string; icon: string; description: string }> = {
  light: { label: '浅色模式', icon: '☀️', description: '明亮清爽的界面风格' },
  dark: { label: '深色模式', icon: '🌙', description: '护眼省电的暗色风格' },
  system: { label: '跟随系统', icon: '💻', description: '自动匹配系统主题设置' },
};

const SettingsPanelComponent: React.FC<SettingsPanelProps> = ({ onClose }) => {
  const aiConfig = useAIConfig();
  const dispatch = useAIConfigDispatch();
  const { isDark, mode } = useTheme();
  const themeDispatch = useThemeDispatch();
  const [config, setConfig] = useState<AIConfig>(aiConfig);

  const [isKeyVisible, setIsKeyVisible] = useState(false);

  const handleConfigChange = (field: keyof AIConfig, value: string) => {
    setConfig((prev) => ({ ...prev, [field]: value }));
  };

  const handleThemeChange = (newMode: ThemeMode) => {
    if (themeDispatch) {
      themeDispatch({ type: 'setMode', mode: newMode });
    }
  };

  return (
    <div className={`fixed inset-0 flex items-center justify-center z-50 ${
      isDark ? 'bg-black/80' : 'bg-black/60'
    }`}>
      <div className={`w-full max-w-md max-h-[85vh] overflow-y-auto m-4 relative rounded-xl shadow-2xl ${
        isDark ? 'bg-slate-800' : 'bg-white'
      }`}>
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 text-xl font-bold z-10 transition-colors ${
            isDark ? 'text-slate-400 hover:text-slate-200' : 'text-neutral-500 hover:text-neutral-700'
          }`}
        >
          ×
        </button>

        <div className="p-6">
          <h2 className={`text-xl font-bold mb-6 ${
            isDark ? 'text-white' : 'text-neutral-900'
          }`}>
            ⚙️ 设置
          </h2>

          <section className="mb-6">
            <h3 className={`text-lg font-semibold mb-4 ${
              isDark ? 'text-white' : 'text-neutral-900'
            }`}>
              选择大模型
            </h3>
            <div className="mb-4">
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-slate-300' : 'text-neutral-700'
              }`}>
                AI 模型
              </label>
              <select
                value={config.provider}
                onChange={(e) =>
                  handleConfigChange(
                    'provider',
                    e.target.value as AIConfig['provider']
                  )
                }
                className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none focus:border-xhs-red ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-white'
                    : 'bg-white border-neutral-300 focus:border-xhs-red'
                }`}
              >
                <option value="chatgpt">ChatGPT</option>
                <option value="claude">Claude</option>
                <option value="qwen">通义千问</option>
              </select>
            </div>
          </section>

          <section className="mb-6">
            <h3 className={`text-lg font-semibold mb-4 ${
              isDark ? 'text-white' : 'text-neutral-900'
            }`}>
              API 配置
            </h3>
            <div className="mb-4">
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-slate-300' : 'text-neutral-700'
              }`}>
                API Key
              </label>
              <div className="relative">
                <input
                  type={isKeyVisible ? 'text' : 'password'}
                  value={config.apiKey}
                  onChange={(e) => handleConfigChange('apiKey', e.target.value)}
                  placeholder="请输入您的 API Key..."
                  className={`w-full px-3 py-2 pr-10 text-sm rounded-lg border focus:outline-none ${
                    isDark
                      ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:border-xhs-red'
                      : 'bg-white border-neutral-300 placeholder-neutral-500 focus:border-xhs-red'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setIsKeyVisible(!isKeyVisible)}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 transition-colors ${
                    isDark ? 'text-slate-400 hover:text-slate-200' : 'text-neutral-500 hover:text-neutral-700'
                  }`}
                >
                  {isKeyVisible ? '🙈' : '👁️'}
                </button>
              </div>
            </div>
          </section>

          <section className="mb-6">
            <h3 className={`text-lg font-semibold mb-4 ${
              isDark ? 'text-white' : 'text-neutral-900'
            }`}>
              🎨 主题设置
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {(Object.entries(themeModeLabels) as [ThemeMode, typeof themeModeLabels[ThemeMode]][]).map(
                ([themeMode, config]) => (
                  <button
                    key={themeMode}
                    onClick={() => handleThemeChange(themeMode)}
                    className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                      mode === themeMode
                        ? 'border-xhs-red bg-xhs-red/10'
                        : isDark
                        ? 'border-slate-600 bg-slate-700 hover:border-slate-500'
                        : 'border-neutral-200 bg-neutral-50 hover:border-neutral-300'
                    }`}
                  >
                    <div className="text-2xl mb-1">{config.icon}</div>
                    <div className={`text-sm font-medium ${
                      isDark ? 'text-slate-200' : 'text-neutral-800'
                    }`}>
                      {config.label}
                    </div>
                    <div className={`text-xs mt-1 ${
                      isDark ? 'text-slate-400' : 'text-neutral-500'
                    }`}>
                      {config.description}
                    </div>
                  </button>
                )
              )}
            </div>
          </section>

          <div className={`flex gap-3 pt-4 border-t ${
            isDark ? 'border-slate-700' : 'border-neutral-200'
          }`}>
            <button
              onClick={() => {
                dispatch({ type: 'update', data: config });
                onClose();
              }}
              disabled={!config.apiKey.trim()}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-xhs-red rounded-lg hover:bg-xhs-red-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              保存
            </button>

            <button
              onClick={onClose}
              className={`px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors ${
                isDark
                  ? 'text-slate-300 bg-slate-700 border-slate-600 hover:bg-slate-600'
                  : 'text-neutral-700 bg-white border-neutral-300 hover:bg-neutral-50'
              }`}
            >
              取消
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SettingsPanel = memo(SettingsPanelComponent);
