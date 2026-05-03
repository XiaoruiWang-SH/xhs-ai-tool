import React, { useState } from 'react';
import { Header } from './Header';
import { useTheme } from '../services/ThemeContext';

interface LayoutProps {
  children: React.ReactNode;
  onSettingsClick: () => void;
  onHistoryClick?: () => void;
  onTemplateClick?: () => void;
  onBatchClick?: () => void;
  onAnalyticsClick?: () => void;
}

export type TabType = 'chat' | 'settings' | 'history' | 'templates' | 'batch' | 'analytics';

interface Tab {
  type: TabType;
  label: string;
  icon: string;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  onSettingsClick,
  onHistoryClick,
  onTemplateClick,
  onBatchClick,
  onAnalyticsClick,
}) => {
  const { isDark } = useTheme();

  return (
    <div className={`flex flex-col h-screen max-w-sm mx-auto ${
      isDark ? 'bg-slate-900' : 'bg-chrome-bg'
    }`}>
      <Header
        onSettingsClick={onSettingsClick}
        onHistoryClick={onHistoryClick}
        onTemplateClick={onTemplateClick}
        onBatchClick={onBatchClick}
        onAnalyticsClick={onAnalyticsClick}
      />

      {children}
    </div>
  );
};

export const TabContent: React.FC<{
  tabType: TabType;
  isActive?: boolean;
  children: React.ReactNode;
  className?: string;
}> = ({ isActive = false, children, className = '' }) => {
  if (!isActive) return null;

  return <div className={`h-full ${className}`}>{children}</div>;
};
