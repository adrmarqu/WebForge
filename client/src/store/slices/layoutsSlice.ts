import type { AppSlice } from "../types/app";
import type { LayoutsList } from "../types/web";
import { initialBlankState } from "../functions/templates";

/* Headers and Footers */
export interface LayoutsSlice
{
    layouts: LayoutsList[];
}

export const createLayoutsSlice: AppSlice<LayoutsSlice> = () =>
({
    layouts: initialBlankState.layouts,
});
