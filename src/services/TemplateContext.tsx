import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { Template, TemplateAction } from '../types/templateTypes';
import { getBuiltinTemplates, templateReducer } from '../types/templateTypes';

const CUSTOM_TEMPLATES_STORAGE_KEY = 'xhs-ai-custom-templates';

function loadTemplates(): Template[] {
  const builtinTemplates = getBuiltinTemplates();
  let customTemplates: Template[] = [];

  try {
    const stored = localStorage.getItem(CUSTOM_TEMPLATES_STORAGE_KEY);
    if (stored) {
      customTemplates = JSON.parse(stored).map((item: any) => ({
        ...item,
        createdAt: new Date(item.createdAt),
      }));
    }
  } catch (error) {
    console.error('Failed to load custom templates from storage:', error);
  }

  return [...customTemplates, ...builtinTemplates];
}

function saveCustomTemplatesToStorage(templates: Template[]): void {
  try {
    const customTemplates = templates.filter((t) => t.source === 'custom');
    localStorage.setItem(CUSTOM_TEMPLATES_STORAGE_KEY, JSON.stringify(customTemplates));
  } catch (error) {
    console.error('Failed to save custom templates to storage:', error);
  }
}

const TemplateContext = createContext<Template[]>([]);
const TemplateDispatchContext = createContext<React.Dispatch<TemplateAction> | null>(null);

export function TemplateProvider({ children }: { children: React.ReactNode }) {
  const [templates, dispatch] = useReducer(templateReducer, loadTemplates());

  useEffect(() => {
    saveCustomTemplatesToStorage(templates);
  }, [templates]);

  return (
    <TemplateContext.Provider value={templates}>
      <TemplateDispatchContext.Provider value={dispatch}>
        {children}
      </TemplateDispatchContext.Provider>
    </TemplateContext.Provider>
  );
}

export function useTemplates() {
  const context = useContext(TemplateContext);
  if (context === undefined) {
    throw new Error('useTemplates must be used within a TemplateProvider');
  }
  return context;
}

export function useTemplatesDispatch() {
  const context = useContext(TemplateDispatchContext);
  if (context === undefined) {
    throw new Error('useTemplatesDispatch must be used within a TemplateProvider');
  }
  return context;
}
