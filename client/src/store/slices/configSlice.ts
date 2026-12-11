import type { AppSlice } from "../types/app";
import type { WebConfig, WebData } from "../types/config";
import { initialBlankState } from "../functions/templates";

/* Website configuration */
export interface ConfigSlice
{
    website: WebData;
    config: WebConfig;

    setFavicon: (favicon: string) => void;
    setName: (webName: string) => void;
}

export const createConfigSlice: AppSlice<ConfigSlice> = (set) =>
({
    website: initialBlankState.website,
    config: initialBlankState.config,

    setFavicon: (favicon) =>
        set((state) => ({
            config: { ...state.config, favicon },
        })),

    setName: (webName) =>
        set((state) => ({
            website: { ...state.website, name: webName },
        })),
});
