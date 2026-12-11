import type { AppSlice } from "../types/app";
import type { ComponentsList } from "../types/web";
import { initialBlankState } from "../functions/templates";

/* Components */
export interface ComponentsSlice
{
    components: ComponentsList[];
}

export const createComponentsSlice: AppSlice<ComponentsSlice> = () =>
({
    components: initialBlankState.components,
});
