export interface NumberType
{
    nbr?: number;
    unit?: string;
}

interface LangState
{
    default: string;
    langs: string[];
}

export interface TypoState
{
    name: string;
    weight: number;
}

export interface MultipleNumber
{
    top: NumberType;
    right: NumberType;
    bottom: NumberType;
    left: NumberType;
}

export interface WebConfig
{
    name: string;
    prefix?: string;
    sufix?: string;

    max_width?: NumberType;
    padding: MultipleNumber;
    bg?: string;
    typo_primary?: TypoState;
    typo_secondary?: TypoState;
    typo_special?: TypoState;

    lang: LangState;
}

export interface WebData
{
    template: string;
    version: string;

    creation: string;
    last: string;
    exp: string;
    save: string;
}
