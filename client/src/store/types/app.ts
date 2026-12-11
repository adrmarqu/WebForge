import type { StateCreator } from "zustand";
import type { WebData, WebConfig } from "./config";
import type { FormsList, ComponentsList, LayoutsList, PagesList } from "./web";
import type { AppStore } from "../useAppStore";

export interface TyposList
{
    name: string;
    typo: string;
}

interface ColorState
{
    id: string;
    color: string;
    hover?: string;
}

export interface ColorPalette
{
    id: string;
    type: "bg" | "text" | "state" | "other";
    color: ColorState;
    dark_color?: ColorState;
}

export interface AppState
{
    // Slice 1
    website: WebData;
    config: WebConfig;
    // Slice 2
    colors: ColorPalette[];
    typos: TyposList[];
    // Slice 3
    pages: PagesList[];
    // Slice 4
    layouts: LayoutsList[];
    // Slice 5
    components: ComponentsList[];
    // Slice 6
    forms: FormsList[];
    // Slice 7
    images: string[];
    icons: string[];
}

export type AppSlice<T> = StateCreator<
    AppStore,
    [["zustand/persist", unknown]],
    [],
    T
>;
