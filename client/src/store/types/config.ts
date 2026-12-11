interface NumberType
{
    nbr: number;
    ext?: string;
}

interface LangState
{
    default: string;
    langs: string[];
}

interface TypoState
{
    name: string;
    weight: number;
}

export interface WebConfig
{
    favicon?: string;
    prefix?: string;
    sufix?: string;

    max_width: NumberType;
    padding: NumberType;
    bg: string;
    typo_primary: TypoState;
    typo_secondary: TypoState;
    typo_special: TypoState;

    lang: LangState;
}

export interface WebData
{
    name: string;
    template: string;
    version: string;

    creation: string;
    last: string;
    exp: string;
    save: string;
}
