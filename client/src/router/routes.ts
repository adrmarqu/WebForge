export const DASHBOARD = "/dashboard";
export const MASTER = "admin"
export const DASH_ADMIN = `${DASHBOARD}/${MASTER}`;

export const RELATIVE =
{
    WELCOME: `welcome`,
    UPDATE: `updates`,
    STAT: `stats`,
    /* Dashboard config */
    CONFIG: `general`,
    WEBSITE: `website`,
    LANG: `languages`,
    /* Dashboard styles */
    COLOR: `colors`,
    TYPO: `typography`,
    PRESET: `presets`,
    /* Dasboard media */
    MEDIA: `media`,
    ICON: `icons`,
    UPLOAD_IMAGE: `upload/images`,
    UPLOAD_ICON: `upload/icons`,
    /* Dashboard ui */
    PAGE: `pages`,
    LAYOUT: `layouts`,
    COMPONENT: `components`,
    FORM: `forms`,
    /* Dashboard admin */
    ADMIN:
    {
        PROFILE: `profile`,
        TPL: `templates`,
        PAGE: `pages`,
        LAYOUT: `layouts`,
        COMPONENT: `components`,
        FORM: `forms`,
        MEDIA: `media`,
        ICON: `icons`,
        COLOR: `colors`,
        TYPO: `typography`,
    },
    /* Dashboard project */
    END: `download-project`,
    EXPORT: `export`,
    IMPORT: `import`,
    RESET: `change-template`
};

const addPrefix = <T extends Record<string, string>>(prefix: string, routes: T) =>
Object.fromEntries(
    Object.entries(routes).map(([key, route]) => [key, `${prefix}/${route}`]) 
) as { [K in keyof T]: `${string}/${T[K]}`};

const { ADMIN: adminRel, ...panelRel } = RELATIVE;

export const PATH =
{
    HOME: "/",
    LOGIN: "/admin/login",
    EDITOR: "/editor",
    PREVIEW: "/preview",
    DOWNLOAD: "/download",

    PANEL:
    {
        ...addPrefix(DASHBOARD, panelRel),
        ADMIN: addPrefix(DASH_ADMIN, adminRel)
    }
} as const;

const EXCLUDED_PANEL_ROUTES = new Set<string>(
[
    PATH.PANEL.END,
    PATH.PANEL.EXPORT,
    PATH.PANEL.IMPORT,
    PATH.PANEL.RESET,
    PATH.PANEL.ADMIN.PROFILE,
    PATH.PANEL.ADMIN.TPL,
    PATH.PANEL.ADMIN.PAGE,
    PATH.PANEL.ADMIN.COMPONENT,
    PATH.PANEL.ADMIN.FORM,
    PATH.PANEL.ADMIN.MEDIA,
    PATH.PANEL.ADMIN.ICON,
    PATH.PANEL.ADMIN.COLOR,
    PATH.PANEL.ADMIN.TYPO
]);

/* Routes that zustand will save */
export const VALID_ROUTES = new Set<string>(
[
    PATH.EDITOR,
    ...Object.values(PATH.PANEL).flatMap((route) =>
        typeof route === "string" && !EXCLUDED_PANEL_ROUTES.has(route) ? [route] : []
    ),
    ...Object.values(PATH.PANEL.ADMIN)
]);

const normalizeRoute = (route: string) =>
    route.length > 1 ? route.replace(/\/+$/, "").toLowerCase() : route;

export const isContinuePath = (route: string) => 
    VALID_ROUTES.has(normalizeRoute(route));