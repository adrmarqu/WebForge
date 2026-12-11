import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AppState } from "./types/app";
import { loadTemplateData } from "./functions/templates";
import { createConfigSlice, type ConfigSlice } from "./slices/configSlice";
import { createThemeSlice, type ThemeSlice } from "./slices/themeSlice";
import { createPagesSlice, type PagesSlice } from "./slices/pagesSlice";
import { createLayoutsSlice, type LayoutsSlice } from "./slices/layoutsSlice";
import { createComponentsSlice, type ComponentsSlice } from "./slices/componentsSlice";
import { createFormsSlice, type FormsSlice } from "./slices/formsSlice";
import { createMediaSlice, type MediaSlice } from "./slices/mediaSlice";

export type AppStore = ConfigSlice &
    ThemeSlice &
    PagesSlice &
    LayoutsSlice &
    ComponentsSlice &
    FormsSlice &
    MediaSlice & {
        loadTemplate: (jsonData: AppState) => void;
    };

export const useAppStore = create<AppStore>()(
    persist(
        (...a) => {
            const [set] = a;
            return {
                ...createConfigSlice(...a),
                ...createThemeSlice(...a),
                ...createPagesSlice(...a),
                ...createLayoutsSlice(...a),
                ...createComponentsSlice(...a),
                ...createFormsSlice(...a),
                ...createMediaSlice(...a),

                // Templates
                loadTemplate: (jsonData) => set(loadTemplateData(jsonData)),
            };
        },
        { name: "webforge-app" }
    )
);
