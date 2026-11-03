import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState } from '../types/app';

interface AppStore extends AppState
{
    loadProjectData: (jsonData: AppState) => void,
    clearProjectData: () => void
}

export const useAppStore = create<AppStore>()(persist((set, get) => 
({
    // Data from blank template
    website:
    {
        name: "",
        template: "blank",
        version: "1.0.0",
        creation: "",
        last: ""
    },

    config:
    {
        max_width: { nbr: 100, ext: "%" },
        padding: { nbr: 0 },
        bg: "white",
        typo_primary: { name: "inter", weight: 700 },
        typo_secondary: { name: "inter", weight: 600 },
        typo_special: { name: "inter", weight: 400 },

        lang: { default: "en", langs: ["en"]}
    },

    colors: [],
    
    typos: [{ name: "inter", typo: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif" }],
    
    pages: [],
    layouts: [],
    components: [],
    forms: [],
    images: [],
    icons: [],

    loadProjectData: (jsonData) => set( 
    {
        website:
        {
            ...jsonData.website,

            creation: jsonData.website.creation || new Date(),
            last: new Date()
        },
        config: jsonData.config,
        colors: jsonData.colors,
        typos: jsonData.typos,
        pages: jsonData.pages,
        layouts: jsonData.layouts,
        components: jsonData.components,
        forms: jsonData.forms,
        images: jsonData.images,
        icons: jsonData.icons
    }),

    clearProjectData: () => set(
    {
        website:
        {
            name: "",
            template: "blank",
            version: "1.0.0",
            creation: "",
            last: ""
        },
        config: {
            max_width: { nbr: 100, ext: "%" },
            padding: { nbr: 0 },
            bg: "white",
            typo_primary: { name: "inter", weight: 700 },
            typo_secondary: { name: "inter", weight: 600 },
            typo_special: { name: "inter", weight: 400 },
            lang: { default: "en", langs: ["en"]}
        },
        colors: [],
        typos: [{ name: "inter", typo: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif" }],
        pages: [],
        layouts: [],
        components: [],
        forms: [],
        images: [],
        icons: []
    })
}),
{ name: 'webforge-app' }
));