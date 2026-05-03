import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { HistoryItem, HistoryAction } from '../types/historyTypes';
import { initialHistory, historyReducer } from '../types/historyTypes';

const HISTORY_STORAGE_KEY = 'xhs-ai-history';
const MAX_HISTORY_ITEMS = 100;

const HistoryContext = createContext<HistoryItem[]>(initialHistory);
const HistoryDispatchContext = createContext<React.Dispatch<HistoryAction> | null>(null);

function loadHistoryFromStorage(): HistoryItem[] {
  try {
    const stored = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((item: any) => ({
        ...item,
        createdAt: new Date(item.createdAt),
      }));
    }
  } catch (error) {
    console.error('Failed to load history from storage:', error);
  }
  return initialHistory;
}

function saveHistoryToStorage(history: HistoryItem[]): void {
  try {
    const limitedHistory = history.slice(0, MAX_HISTORY_ITEMS);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(limitedHistory));
  } catch (error) {
    console.error('Failed to save history to storage:', error);
  }
}

export function HistoryProvider({ children }: { children: React.ReactNode }) {
  const [history, dispatch] = useReducer(historyReducer, loadHistoryFromStorage());

  useEffect(() => {
    saveHistoryToStorage(history);
  }, [history]);

  return (
    <HistoryContext.Provider value={history}>
      <HistoryDispatchContext.Provider value={dispatch}>
        {children}
      </HistoryDispatchContext.Provider>
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const context = useContext(HistoryContext);
  if (context === undefined) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
}

export function useHistoryDispatch() {
  const context = useContext(HistoryDispatchContext);
  if (context === undefined) {
    throw new Error('useHistoryDispatch must be used within a HistoryProvider');
  }
  return context;
}
