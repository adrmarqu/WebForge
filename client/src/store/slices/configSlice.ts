import type { AppSlice } from "../types/app";
import type { WebConfig, WebData } from "../types/config";
import { initialBlankState } from "../functions/templates";

/* Website configuration */
export interface ConfigSlice
{
    website: WebData;
    config: WebConfig;

    setName: (webName: string) => void;
}

export const createConfigSlice: AppSlice<ConfigSlice> = (set) =>
({
    website: initialBlankState.website,
    config: initialBlankState.config,

    setName: (webName) =>
        set((state) => ({
            website: { ...state.website, name: webName },
        })),
});
