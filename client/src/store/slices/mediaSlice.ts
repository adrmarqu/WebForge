import type { AppSlice } from "../types/app";
import { initialBlankState } from "../functions/templates";

/* Images and icons */
export interface MediaSlice
{
    images: string[];
    icons: string[];
}

export const createMediaSlice: AppSlice<MediaSlice> = () =>
({
    images: initialBlankState.images,
    icons: initialBlankState.icons,
});
