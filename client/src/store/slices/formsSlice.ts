import type { AppSlice } from "../types/app";
import type { FormsList } from "../types/web";
import { initialBlankState } from "../functions/templates";

/* Forms */
export interface FormsSlice
{
    forms: FormsList[];
}

export const createFormsSlice: AppSlice<FormsSlice> = () =>
({
    forms: initialBlankState.forms,
});
