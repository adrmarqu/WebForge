import type { AppState } from "../types/app";

// Inital zustand
export const initialBlankState: AppState =
{
    website:
    {
        name: "",
        template: "blank",
        version: "1.0.0",
        creation: "",
        last: "",
        exp: "",
        save: ""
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
    icons: []
};

// Load template
export const loadTemplateData = (jsonData: AppState) => 
{
    return {
        website:
        {
            ...jsonData.website,

            creation: jsonData.website.creation || new Date().toISOString(),
            last: new Date().toISOString()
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
    };
};