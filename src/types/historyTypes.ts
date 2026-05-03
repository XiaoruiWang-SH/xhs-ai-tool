import type { MessageSource } from '../services/messageTypes';

export type ContentCategory = 'post' | 'comment' | 'title' | 'all';

export interface HistoryItem {
  id: string;
  type: ContentCategory;
  messageSource: MessageSource;
  title?: string;
  content: string;
  tags?: string[];
  category?: string;
  createdAt: Date;
  usedCount: number;
  isFavorite: boolean;
  metadata?: {
    model?: string;
    generationTime?: number;
    originalInput?: string;
    images?: string[];
  };
}

export interface HistoryGroup {
  date: string;
  items: HistoryItem[];
}

export type HistoryAction =
  | { type: 'add'; data: HistoryItem }
  | { type: 'update'; id: string; data: Partial<HistoryItem> }
  | { type: 'delete'; id: string }
  | { type: 'toggleFavorite'; id: string }
  | { type: 'setCategory'; id: string; category: string }
  | { type: 'clear'; category?: ContentCategory }
  | { type: 'load'; data: HistoryItem[] };

export const initialHistory: HistoryItem[] = [];

export function historyReducer(
  history: HistoryItem[],
  action: HistoryAction
): HistoryItem[] {
  switch (action.type) {
    case 'add': {
      return [action.data, ...history];
    }
    case 'update': {
      return history.map((item) =>
        item.id === action.id ? { ...item, ...action.data } : item
      );
    }
    case 'delete': {
      return history.filter((item) => item.id !== action.id);
    }
    case 'toggleFavorite': {
      return history.map((item) =>
        item.id === action.id ? { ...item, isFavorite: !item.isFavorite } : item
      );
    }
    case 'setCategory': {
      return history.map((item) =>
        item.id === action.id ? { ...item, category: action.category } : item
      );
    }
    case 'clear': {
      if (action.category && action.category !== 'all') {
        return history.filter((item) => item.type !== action.category);
      }
      return [];
    }
    case 'load': {
      return action.data;
    }
    default: {
      throw Error('Unknown action: ' + (action as any).type);
    }
  }
}
