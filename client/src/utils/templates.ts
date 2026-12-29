import type { AppState } from "../store/types/app";

const TEMPLATE_NAMES: Record<string, string> = {
    blank: "New project",
    states: "State colors",
};

interface TemplateModule
{
    default:
    {
        meta?:
        {
            image?: string;
            name?: string;
        };
        website:
        {
            template: string;
            [key: string]: any
        }
        [key: string]: any;
    }
};

const templateFiles = import.meta.glob<TemplateModule>(
    '../data/templates/*.json',
    { eager: true }
);

export const templatesList = Object.entries(templateFiles).map(([path, module]) =>
{
    const data = module.default || module;
    const tplId = data.website.template;

    return {
        id: tplId,
        name: TEMPLATE_NAMES[tplId] || data.meta?.name || tplId,
        image: data.meta?.image || '/thumbnails/templates/blank.webp'
    };
});

export const getTemplate = (id: string): AppState | null =>
{
    const entry = Object.entries(templateFiles).find(([path, module]) => 
    {
        const data = module.default || module;
        return data.website.template === id;
    });
    if (!entry) return null;

    const moduleData = entry[1].default || entry[1];
    
    return JSON.parse(JSON.stringify(moduleData));
};