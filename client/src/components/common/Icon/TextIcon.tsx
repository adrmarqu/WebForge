import Icon, { type IconSize } from "./Icon";

interface TextIconProps
{
    children: React.ReactNode;
    src: string;
    alt: string;
    title?: string;
    name?: string;
    size?: IconSize;
}

function TextIcon({children, src, alt, title = alt, size = "md", name}: TextIconProps)
{
    return (
    <span className="text-icon" title={name}>
        <Icon src={src} alt={alt} title={title} size={size} />
        <span>{children}</span>
    </span>
    );
}

export default TextIcon;