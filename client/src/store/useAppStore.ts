import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState } from './types/app';
import { initialBlankState, loadTemplateData } from './functions/templates';

interface AppStore extends AppState
{
    loadTemplate: (jsonData: AppState) => void,
    
    favicon?: string,
    setFavicon: (favicon: string) => void,

    webName?: string,
    setName: (webName: string) => void
}

export const useAppStore = create<AppStore>()(persist((set, get) => 
({
    // Templates
    ...initialBlankState,
    loadTemplate: (jsonData) => set(loadTemplateData(jsonData)),

    // Website config
    setFavicon: (favicon) => set({ favicon }),
    setName: (webName) => set({ webName })
}),
    { name: 'webforge-app' }
));