/* <a code={content}> */
interface AttributeList
{
    code: string;
    content?: string;
}

/*
html:   <code [attributes]>{children}</code>
others: layouts, forms or components
*/
export interface PageElement
{
    id: string;
    type: "html" | "component" | "form" | "layout";
    // Others (component, form, layout)
    ref?: string;
    // Only html
    code?: string;
    attributes?: AttributeList[];
    children?: string | number | PageElement[];
}

export interface PagesList
{
    name: string;
    title: string;
    path: string;
    content?: PageElement[];
    styles?: string[];
    scripts?: string[];
}

export interface LayoutsList
{
    name: string;
    type: "header" | "footer";
    content?: PageElement[];
    styles?: string[];
    scripts?: string[];
}

export interface ComponentsList
{
    name: string;
    content?: PageElement[];
    styles?: string[];
    scripts?: string[];
}

export interface FormsList
{
    name: string;
    content?: PageElement[];
    styles?: string[];
    scripts?: string[];
}
