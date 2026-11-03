interface ThumbnailCardProps
{
    thumbnail?: string;
    title?: string;
    alt?: string;
    type?: string; 
    onClick: () => void;
}

const ThumbnailCard = ({thumbnail = "", title, alt = "", onClick, type = "tpl"}: ThumbnailCardProps) =>
{
    const src = thumbnail ?? `/thumbnails/${type}/blank.webp`;
    return (
    <div onClick={onClick}>
        <img src={src} alt={alt} title={alt} />
        <p>{title}</p>
    </div>
    );
}

export default ThumbnailCard;