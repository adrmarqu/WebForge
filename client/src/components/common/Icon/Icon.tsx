import './Icon.scss';

export type IconSize = "sm" | "md" | "lg";

interface IconProps
{
    src: string;
    alt: string;
    title?: string;
    size?: IconSize;
}

function Icon({src, alt, title = alt, size = "md"}: IconProps)
{
    return (
        <img
            className={`icon ${size}`}
            src={src}
            alt={alt}
            title={title}
        />
    );
}

export default Icon;