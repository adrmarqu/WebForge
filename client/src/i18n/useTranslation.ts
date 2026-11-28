import { useState } from "react";
import { es } from "./locales/es";
import { en } from "./locales/en";

const translations = { en, es };
export type Language = 'en' | 'es';

let currentLang: Language = 'es';

/* export const t = (code: string, lang: Language = currentLang): string =>
{
    const keys = code.split('.');
    let current: unknown = translations[lang];

    for (const key of keys)
    {
        if (current && typeof current === 'object' && key in current)
            current = (current as Record<string, unknown>)[key];
        else
            return code;
    }
    if (current && typeof current === 'object' && 'default' in current)
        return (current as Record<string, unknown>).default as string;

    return typeof current === 'string' ? current : code;
}; */

const resolveKey = (code: string, lang: Language = currentLang): unknown =>
{
    const keys = code.split('.');
    let current: unknown = translations[lang];

    for (const key of keys)
    {
        if (current && typeof current === 'object' && key in current) 
            current = (current as Record<string, unknown>)[key];
        else return undefined;
    }

    if (current && typeof current === 'object' && 'default' in current)
        return (current as Record<string, unknown>).default;

    return current;
};

export const t = (code: string, lang: Language = currentLang): string =>
{
    const value = resolveKey(code, lang);
    return typeof value === 'string' ? value : code;
};

export const tList = (code: string, lang: Language = currentLang): string[] =>
{
    const value = resolveKey(code, lang);
    return Array.isArray(value)
        ? value.filter((item): item is string => typeof item === 'string')
        : [];
};

export const tItem = (code: string, index: number, lang: Language = currentLang): string => 
{
    const list = tList(code, lang);
    return list[index] ?? `${code}[${index}]`;
};

export const useTranslation = () =>
{
    const [lang, setLang] = useState<Language>(currentLang);

    const changeLanguage = (newLang: Language) =>
    {
        currentLang = newLang;
        setLang(newLang);
    };

    return { lang, changeLanguage, t, tList, tItem };
};