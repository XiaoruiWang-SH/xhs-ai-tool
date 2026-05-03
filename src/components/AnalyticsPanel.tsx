import React, { useState, useMemo } from 'react';
import { useTheme } from '../services/ThemeContext';
import { analyzeContent, type ContentAnalysis, type HotKeyword, type TrafficWord, type ForbiddenWord, type AnalysisSuggestion } from '../types/analyticsTypes';

interface AnalyticsPanelProps {
  onClose: () => void;
  title?: string;
  content?: string;
}

const ScoreBar: React.FC<{ score: number; label: string; color?: 'green' | 'yellow' | 'red' }> = ({ score, label, color }) => {
  const actualColor = color || (score >= 80 ? 'green' : score >= 60 ? 'yellow' : 'red');
  const colorClasses = {
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
  };

  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-600">{label}</span>
        <span className={`text-sm font-bold ${actualColor === 'green' ? 'text-green-600' : actualColor === 'yellow' ? 'text-yellow-600' : 'text-red-600'}`}>
          {score}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-1.5">
        <div
          className={`h-1.5 rounded-full transition-all duration-500 ${colorClasses[actualColor]}`}
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>
    </div>
  );
};

const KeywordList: React.FC<{ keywords: HotKeyword[] }> = ({ keywords }) => {
  const { isDark } = useTheme();

  if (!keywords || keywords.length === 0) {
    return (
      <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
        暂未检测到高频关键词
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {keywords.slice(0, 8).map((kw, idx) => (
        <div
          key={idx}
          className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs
            ${kw.category === 'title'
              ? 'bg-blue-100 text-blue-700'
              : kw.category === 'content'
              ? 'bg-purple-100 text-purple-700'
              : 'bg-green-100 text-green-700'
            }`}
        >
          <span>{kw.word}</span>
          <span className="opacity-60">{kw.score}</span>
        </div>
      ))}
    </div>
  );
};

const TrafficWordList: React.FC<{ words: TrafficWord[] }> = ({ words }) => {
  const { isDark } = useTheme();

  if (!words || words.length === 0) {
    return (
      <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
        暂未检测到流量词
      </p>
    );
  }

  const typeColors = {
    trending: 'bg-red-100 text-red-700',
    seo: 'bg-blue-100 text-blue-700',
    popular: 'bg-green-100 text-green-700',
  };

  const typeLabels = {
    trending: '🔥 热门',
    seo: '🔍 SEO',
    popular: '⭐ 流量',
  };

  return (
    <div className="space-y-1.5">
      {words.slice(0, 6).map((tw, idx) => (
        <div key={idx} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`text-xs px-1.5 py-0.5 rounded ${typeColors[tw.type]}`}>
              {typeLabels[tw.type]}
            </span>
            <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
              {tw.word}
            </span>
          </div>
          <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-500'}`}>
            {tw.description}
          </span>
        </div>
      ))}
    </div>
  );
};

const ForbiddenWordList: React.FC<{ words: ForbiddenWord[] }> = ({ words }) => {
  const { isDark } = useTheme();

  if (!words || words.length === 0) {
    return (
      <div className="flex items-center gap-2 py-2">
        <span className="text-green-500">✓</span>
        <span className={`text-sm ${isDark ? 'text-green-400' : 'text-green-600'}`}>
          未检测到敏感词
        </span>
      </div>
    );
  }

  const levelColors = {
    high: 'bg-red-100 text-red-700 border-red-200',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    low: 'bg-orange-100 text-orange-700 border-orange-200',
  };

  const levelLabels = {
    high: '高风险',
    medium: '中风险',
    low: '低风险',
  };

  return (
    <div className="space-y-2">
      {words.map((fw, idx) => (
        <div
          key={idx}
          className={`p-2 rounded-lg border ${levelColors[fw.level]}`}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium px-1.5 py-0.5 rounded bg-white/50">
              {levelLabels[fw.level]}
            </span>
            <span className="text-sm font-medium">{fw.word}</span>
          </div>
          <p className="text-xs opacity-80">{fw.suggestion}</p>
        </div>
      ))}
    </div>
  );
};

const SuggestionList: React.FC<{ suggestions: AnalysisSuggestion[] }> = ({ suggestions }) => {
  const { isDark } = useTheme();

  if (!suggestions || suggestions.length === 0) {
    return null;
  }

  const typeIcons = {
    improvement: '💡',
    warning: '⚠️',
    tip: '💬',
  };

  const typeColors = {
    improvement: isDark ? 'bg-blue-900/30 border-blue-700' : 'bg-blue-50 border-blue-200',
    warning: isDark ? 'bg-red-900/30 border-red-700' : 'bg-red-50 border-red-200',
    tip: isDark ? 'bg-gray-800 border-gray-600' : 'bg-gray-50 border-gray-200',
  };

  const priorityColors = {
    high: isDark ? 'text-red-400' : 'text-red-600',
    medium: isDark ? 'text-yellow-400' : 'text-yellow-600',
    low: isDark ? 'text-gray-400' : 'text-gray-600',
  };

  const priorityLabels = {
    high: '高优先级',
    medium: '中优先级',
    low: '低优先级',
  };

  return (
    <div className="space-y-2">
      {suggestions.map((s) => (
        <div
          key={s.id}
          className={`p-2 rounded-lg border ${typeColors[s.type]}`}
        >
          <div className="flex items-start gap-2">
            <span>{typeIcons[s.type]}</span>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
                  {s.title}
                </span>
                <span className={`text-xs ${priorityColors[s.priority]}`}>
                  {priorityLabels[s.priority]}
                </span>
              </div>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
                {s.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({ onClose, title = '', content = '' }) => {
  const { isDark } = useTheme();
  const [analysis, setAnalysis] = useState<ContentAnalysis | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'keywords' | 'forbidden' | 'suggestions'>('overview');

  const needsAnalysis = useMemo(() => {
    return title.trim() || content.trim();
  }, [title, content]);

  const handleAnalyze = () => {
    const result = analyzeContent(title, content);
    setAnalysis(result);
  };

  React.useEffect(() => {
    if (needsAnalysis) {
      handleAnalyze();
    }
  }, [needsAnalysis, title, content]);

  const tabs = [
    { id: 'overview' as const, label: '📊 概览' },
    { id: 'keywords' as const, label: '🏷️ 关键词' },
    { id: 'forbidden' as const, label: '⚠️ 敏感词' },
    { id: 'suggestions' as const, label: '💡 建议' },
  ];

  return (
    <div className={`fixed inset-0 z-50 flex ${isDark ? 'bg-black/80' : 'bg-black/60'}`}>
      <div
        className={`absolute right-0 top-0 h-full w-80 max-w-full flex flex-col shadow-2xl
          ${isDark ? 'bg-slate-900' : 'bg-white'}`}
      >
        <div className={`flex items-center justify-between p-4 border-b ${
          isDark ? 'border-slate-800' : 'border-gray-200'
        }`}>
          <div>
            <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              📈 数据分析
            </h2>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
              预估热度、流量词、敏感词检测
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

        <div className={`flex border-b ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 text-xs font-medium transition-colors relative
                ${activeTab === tab.id
                  ? isDark
                    ? 'text-white'
                    : 'text-gray-900'
                  : isDark
                    ? 'text-slate-500 hover:text-slate-400'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-2 right-2 h-0.5 bg-xhs-red rounded-full" />
              )}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {!analysis ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-8">
              <div className="text-6xl mb-4">📊</div>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                暂无内容可分析
              </p>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
                生成文案后将自动进行分析
              </p>
            </div>
          ) : (
            <>
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div className={`p-4 rounded-xl ${
                    isDark ? 'bg-slate-800' : 'bg-gradient-to-br from-red-50 to-orange-50'
                  }`}>
                    <div className="text-center mb-3">
                      <div className={`text-4xl font-bold mb-1 ${
                        analysis.overallScore >= 80 ? 'text-green-500' :
                        analysis.overallScore >= 60 ? 'text-yellow-500' : 'text-red-500'
                      }`}>
                        {analysis.overallScore}
                      </div>
                      <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
                        综合评分
                      </span>
                    </div>
                    <div className="flex justify-around text-center">
                      <div>
                        <div className={`text-lg font-bold ${
                          analysis.readabilityScore >= 80 ? 'text-green-500' :
                          analysis.readabilityScore >= 60 ? 'text-yellow-500' : 'text-red-500'
                        }`}>
                          {analysis.readabilityScore}
                        </div>
                        <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-500'}`}>
                          可读性
                        </span>
                      </div>
                      <div>
                        <div className={`text-lg font-bold ${
                          analysis.engagementScore >= 80 ? 'text-green-500' :
                          analysis.engagementScore >= 60 ? 'text-yellow-500' : 'text-red-500'
                        }`}>
                          {analysis.engagementScore}
                        </div>
                        <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-500'}`}>
                          互动性
                        </span>
                      </div>
                      <div>
                        <div className={`text-lg font-bold ${
                          analysis.seoScore >= 80 ? 'text-green-500' :
                          analysis.seoScore >= 60 ? 'text-yellow-500' : 'text-red-500'
                        }`}>
                          {analysis.seoScore}
                        </div>
                        <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-gray-500'}`}>
                          SEO
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={`p-3 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-gray-50'}`}>
                    <h4 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
                      详细评分
                    </h4>
                    <ScoreBar score={analysis.readabilityScore} label="可读性" />
                    <ScoreBar score={analysis.engagementScore} label="互动性" />
                    <ScoreBar score={analysis.seoScore} label="SEO优化" />
                  </div>

                  {analysis.forbiddenWords.length > 0 && (
                    <div className={`p-3 rounded-lg border ${
                      isDark ? 'bg-red-900/20 border-red-800' : 'bg-red-50 border-red-200'
                    }`}>
                      <h4 className={`text-sm font-medium mb-2 ${
                        isDark ? 'text-red-400' : 'text-red-600'
                      }`}>
                        ⚠️ 检测到 {analysis.forbiddenWords.length} 个敏感词
                      </h4>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
                        请切换到"敏感词"标签查看详情
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'keywords' && (
                <div className="space-y-4">
                  <div>
                    <h4 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
                      🔥 高频关键词
                    </h4>
                    <KeywordList keywords={analysis.hotKeywords} />
                  </div>

                  <div className={`border-t pt-4 ${isDark ? 'border-slate-700' : 'border-gray-200'}`}>
                    <h4 className={`text-sm font-medium mb-2 ${isDark ? 'text-slate-200' : 'text-gray-800'}`}>
                      🚀 流量词检测
                    </h4>
                    <TrafficWordList words={analysis.trafficWords} />
                  </div>
                </div>
              )}

              {activeTab === 'forbidden' && (
                <div>
                  <ForbiddenWordList words={analysis.forbiddenWords} />
                </div>
              )}

              {activeTab === 'suggestions' && (
                <div>
                  <SuggestionList suggestions={analysis.suggestions} />
                </div>
              )}
            </>
          )}
        </div>

        <div className={`p-3 border-t ${isDark ? 'border-slate-800' : 'border-gray-200'}`}>
          <p className={`text-xs text-center ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>
            * 分析结果仅供参考，实际效果以平台数据为准
          </p>
        </div>
      </div>

      <div className="flex-1" onClick={onClose} />
    </div>
  );
};
