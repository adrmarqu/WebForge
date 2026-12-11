import type { AppSlice, ColorPalette, TyposList } from "../types/app";
import { initialBlankState } from "../functions/templates";

/* Colors and typography */
export interface ThemeSlice
{
    colors: ColorPalette[];
    typos: TyposList[];
}

export const createThemeSlice: AppSlice<ThemeSlice> = () =>
({
    colors: initialBlankState.colors,
    typos: initialBlankState.typos,
});
