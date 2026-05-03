import type { MessageSource } from '../services/messageTypes';
import type { ContentCategory } from './historyTypes';

export interface BatchGenerationItem {
  id: string;
  index: number;
  title?: string;
  content: string;
  status: 'generating' | 'completed' | 'failed';
  error?: string;
  tags?: string[];
}

export interface BatchGenerationRequest {
  id: string;
  messageSource: MessageSource;
  type: ContentCategory;
  count: number;
  prompt: string;
  images?: string[];
  templateId?: string;
  createdAt: Date;
}

export interface BatchGenerationState {
  request: BatchGenerationRequest | null;
  items: BatchGenerationItem[];
  selectedItemId: string | null;
  isGenerating: boolean;
}

export const initialBatchState: BatchGenerationState = {
  request: null,
  items: [],
  selectedItemId: null,
  isGenerating: false,
};

export type BatchAction =
  | { type: 'start'; request: BatchGenerationRequest; count: number }
  | { type: 'updateItem'; itemId: string; data: Partial<BatchGenerationItem> }
  | { type: 'select'; itemId: string }
  | { type: 'complete' }
  | { type: 'reset' };

export function batchReducer(
  state: BatchGenerationState,
  action: BatchAction
): BatchGenerationState {
  switch (action.type) {
    case 'start': {
      const items: BatchGenerationItem[] = [];
      for (let i = 0; i < action.count; i++) {
        items.push({
          id: `batch-${Date.now()}-${i}`,
          index: i + 1,
          content: '',
          status: 'generating',
        });
      }
      return {
        ...state,
        request: action.request,
        items,
        selectedItemId: null,
        isGenerating: true,
      };
    }
    case 'updateItem': {
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.itemId ? { ...item, ...action.data } : item
        ),
      };
    }
    case 'select': {
      return {
        ...state,
        selectedItemId: action.itemId,
      };
    }
    case 'complete': {
      return {
        ...state,
        isGenerating: false,
      };
    }
    case 'reset': {
      return initialBatchState;
    }
    default: {
      throw Error('Unknown action: ' + (action as any).type);
    }
  }
}
