export interface GuideSubSection {
    title: string;
    paragraphs: string[];
}

export interface GuideSection {
    id: string;
    title: string;
    intro: string;
    subsections: GuideSubSection[];
}

export const WELCOME_GUIDE = {
    title: "Welcome to WebForge",
    intro: "Your visual workspace to design, structure, and export ready-to-use frontend interfaces. Build anything from isolated pieces to complete projects starting from a blank canvas or speeding up the process with our base templates.",
    guideTitle: "Quick guide: What can you create today?",
    guideSubtitle: "This guide explains what each section of WebForge is for and what you can do in it.",
} as const;

export const WELCOME_SECTIONS: GuideSection[] = [
    {
        id: "home",
        title: "Dashboard",
        intro: "In this section you can check the user guide, the latest platform updates, and your project statistics.",
        subsections: [
            {
                title: "Updates",
                paragraphs: [
                    "This shows the WebForge update history. In each entry you can see the version number, release date, and details of added, updated, or removed items.",
                ],
            },
            {
                title: "Statistics",
                paragraphs: [
                    "Here you can check your project statistics, divided into three blocks: general information, content data, and activity.",
                    "Under general information you will see the project name, the base template used, and its current version. The version starts at 1.0.0 and automatically increments every time you export the project.",
                    "Under content data you can see your project counts: how many items of each type (pages, layouts, components, forms, images, etc.) you have created and how many you are currently using.",
                    "Under activity and status you can review the project creation date and the date of its last update or export.",
                ],
            },
        ],
    },
    {
        id: "general",
        title: "General",
        intro: "General settings and basic identity of the project.",
        subsections: [
            {
                title: "Website",
                paragraphs: [
                    "Here you can define the website name, favicon, and prefixes and suffixes for page titles. For example, if you set the prefix 'WebForge | ', all titles will follow the format 'WebForge | Home'.",
                ],
            },
            {
                title: "Website configuration",
                paragraphs: [
                    "Here you can set the site's default values: maximum width, body padding, background, and primary and secondary fonts.",
                    "These values act as an initial baseline, and you can easily modify them later in the editor.",
                    "The padding configured here only applies to the document body and does not affect the internal padding of other components.",
                    "The primary font will be used by default for headings and the secondary font for general text.",
                ],
            },
            {
                title: "Project languages",
                paragraphs: [
                    "In this section you can choose the languages available in your project. You must select a primary language (English by default) and, optionally, add secondary languages.",
                    "All website texts will initially be written in the primary language you have chosen.",
                    "If you select more than one language (or check the corresponding option when exporting the project), translations will be generated in separate files inside the export.",
                ],
            },
        ],
    },
    {
        id: "colors",
        title: "Colors",
        intro: "In this section you can configure the color palette and backgrounds of your project.",
        subsections: [
            {
                title: "Color list",
                paragraphs: [
                    "You will have two separate lists (backgrounds and colors) where you can add, modify, or delete items. Each color can include its state variants (normal, hover, active, and disabled) and, if you enable dark mode, its dark theme equivalents.",
                    "In the backgrounds list you can choose between a solid color or an image. The image can be selected from the Media gallery or uploaded from your computer, in which case it will be saved automatically in Media. If you choose a color, you can also define its dark mode variant.",
                    "In the colors list you can configure the base color, hover state (when hovering with the cursor), active state (when clicking), and disabled state (when the element is disabled).",
                ],
            },
            {
                title: "Add color",
                paragraphs: [
                    "Clicking the add or edit color button opens a modal to configure the new or selected color.",
                    "On the left side of the modal you can assign it a name and enter your preferred color values. On the right side you will have several reference palettes (basic colors, template colors, and colors already used in your project) to pick from directly.",
                ],
            },
        ],
    },
    {
        id: "typo",
        title: "Typography",
        intro: "Here you can manage the fonts available in the project.",
        subsections: [
            {
                title: "Font list",
                paragraphs: [
                    "In this section you will see a list of all fonts loaded in the project. There will always be at least one active font available.",
                ],
            },
            {
                title: "Add font",
                paragraphs: [
                    "In this modal you can add any of the fonts available in the WebForge catalog or import font files from your computer.",
                ],
            },
        ],
    },
    {
        id: "media",
        title: "Media",
        intro: "Project image gallery.",
        subsections: [
            {
                title: "Image gallery",
                paragraphs: [
                    "This section brings together all the images in the project: both those included by default in WebForge and those you have uploaded.",
                ],
            },
            {
                title: "Add images",
                paragraphs: [
                    "You can upload one or multiple images at once from your computer and configure their properties before or after adding them.",
                ],
            },
            {
                title: "Edit image",
                paragraphs: [
                    "You can adjust the width, height, rotation, name, and title of each image, as well as crop it as needed.",
                ],
            },
        ],
    },
    {
        id: "icons",
        title: "Icons",
        intro: "Project icon gallery.",
        subsections: [
            {
                title: "Icon gallery",
                paragraphs: [
                    "This section contains all the icons in the project: those built into WebForge and those you have uploaded. You can use them as logos or icons inside the editor.",
                ],
            },
            {
                title: "Add icons",
                paragraphs: [
                    "You can upload one or multiple icons at once from your computer and adjust their basic details.",
                ],
            },
            {
                title: "Edit icon",
                paragraphs: [
                    "You can edit the name, title, and rotation of each icon.",
                ],
            },
        ],
    },
    {
        id: "pages",
        title: "Pages",
        intro: "In this section you can manage all the pages of your project.",
        subsections: [
            {
                title: "Page list",
                paragraphs: [
                    "Here you will see all the pages created in your project (such as Home, Contact, etc.) along with their route and status.",
                    "From this list you can open each page in the visual editor, duplicate it, modify its basic details (name, URL route, title, and assigned layout), or delete it.",
                ],
            },
            {
                title: "Add page",
                paragraphs: [
                    "When creating a new page you can start from a blank canvas or choose a pre-designed template to speed up your design.",
                    "You just need to specify the page name, its URL route, and, if desired, assign an existing header and footer.",
                ],
            },
        ],
    },
    {
        id: "layouts",
        title: "Layouts",
        intro: "In this section you can manage all the headers and footers of the project.",
        subsections: [
            {
                title: "Layout list",
                paragraphs: [
                    "Here are all the headers and footers available in your project to reuse across different pages.",
                    "You can edit their design, duplicate them to create variants, or delete them if you no longer need them.",
                ],
            },
            {
                title: "Add layout",
                paragraphs: [
                    "You can create a new header or footer from scratch or starting from a WebForge base template, and customize its logo, navigation links, and styles in the editor.",
                ],
            },
        ],
    },
    {
        id: "components",
        title: "Components",
        intro: "In this section you can manage all the reusable components of the project.",
        subsections: [
            {
                title: "Component list",
                paragraphs: [
                    "Here you will find all the components created or imported into your project (cards, banners, buttons, content blocks, etc.).",
                    "From the list you can open them to edit, duplicate, or delete them, maintaining visual consistency across all pages where you use them.",
                ],
            },
            {
                title: "Add component",
                paragraphs: [
                    "You can design a custom component from scratch or use one of WebForge's pre-designed components as a base to reuse on any page or layout.",
                ],
            },
        ],
    },
    {
        id: "forms",
        title: "Forms",
        intro: "In this section you can manage all the forms of the project.",
        subsections: [
            {
                title: "Form list",
                paragraphs: [
                    "All your website forms (contact, subscription, registration, etc.) are grouped here so you can easily review, edit, duplicate, or delete them.",
                ],
            },
            {
                title: "Add form",
                paragraphs: [
                    "You can create a new form from scratch or from a base template, configuring its fields, labels, validations, and submit button before inserting it into your pages.",
                ],
            },
        ],
    },
    {
        id: "project",
        title: "Project",
        intro: "In this section you will find the project management options: export project, export JSON, import, or delete.",
        subsections: [
            {
                title: "Export project",
                paragraphs: [
                    "Generates and downloads the complete source code of your frontend project ready to use or deploy, including pages, styles, media assets, and language files if applicable.",
                    "Every time you export the project, its version number will automatically increment.",
                ],
            },
            {
                title: "Export JSON",
                paragraphs: [
                    "Downloads a JSON file with all the configuration, structure, styles, and content of your project. Useful as a backup or to move the project to another environment.",
                ],
            },
            {
                title: "Import project",
                paragraphs: [
                    "Allows you to load a JSON file previously exported from WebForge to restore a full project or continue working on a saved configuration.",
                ],
            },
            {
                title: "Delete project",
                paragraphs: [
                    "Permanently deletes the current project along with all its pages, layouts, components, styles, and associated files. This action cannot be undone.",
                ],
            },
        ],
    },
];
