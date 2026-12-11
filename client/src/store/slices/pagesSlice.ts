import type { AppSlice } from "../types/app";
import type { PagesList } from "../types/web";
import { initialBlankState } from "../functions/templates";

/* Pages */
export interface PagesSlice
{
    pages: PagesList[];
}

export const createPagesSlice: AppSlice<PagesSlice> = () =>
({
    pages: initialBlankState.pages,
});
