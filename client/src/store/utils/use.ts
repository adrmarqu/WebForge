import type { PageElement, PagesList } from "../types/web";
import { useAppStore } from "../useAppStore";

interface CountProps
{
    layouts: number;
    components: number;
    forms: number;
    images: number;
    icons: number;
};

/* Count components, forms and layouts */
export const countUsedElements = (): CountProps =>
{
    const pages: PagesList[] = useAppStore((state) => state.pages);
    const counts: CountProps = { layouts: 0, components: 0, forms: 0, images: 0, icons: 0 };
    const imagesId: string[] = [];
    const iconsId: string[] = [];

    const walk = (elements?: PageElement[]) =>
    {
        if (!elements) return ;

        for (const item of elements)
        {
            if (item.type === "component") counts.components++;
            else if (item.type === "layout") counts.layouts++;
            else if (item.type === "form") counts.forms++;
            else if (item.type === "html" && item.attributes)
            {
                for (const attr of item.attributes)
                {
                    if (attr.code === "id_img"
                        && attr.content
                        && imagesId.includes(attr.content))
                        !imagesId.push(attr.content);
                    else if (attr.code === "id_icon"
                        && attr.content
                        && !iconsId.includes(attr.content))
                        iconsId.push(attr.content);
                }
            }

            if (Array.isArray(item.children)) walk(item.children);
        }
    };
    for (const page of pages) { walk(page.content); }

    counts.images = imagesId.length;
    counts.icons = iconsId.length;
    return counts;
};