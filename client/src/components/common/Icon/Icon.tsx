import './Icon.scss';

interface IconProps
{
    src: string;
    alt?: string;
    size?: "sm" | "md" | "lg";
};

const Icon = ({src, alt = "Logo", size = "sm"}: IconProps) =>
{
    return <img
                src={src} 
                alt={alt} 
                title={alt}
                className={`app-icon ${size}`}
            />;
};

export default Icon;