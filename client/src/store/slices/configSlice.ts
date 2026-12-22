import type { AppSlice } from "../types/app";
import type { WebConfig, WebData } from "../types/config";
import { initialBlankState } from "../functions/templates";

/* Website configuration */
export interface ConfigSlice
{
    website: WebData;
    config: WebConfig;

    updateConfig: (partial: Partial<WebConfig>) => void;
}

export const createConfigSlice: AppSlice<ConfigSlice> = (set) =>
({
    website: initialBlankState.website,
    config: initialBlankState.config,

    updateConfig: (partial) =>
        set((state) => ({
            config: { ...state.config, ...partial },
        })),
});
