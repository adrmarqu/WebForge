import './TitleSection.scss';

interface TitleProps
{
    title: string;
};

const TitleSection = ({title}: TitleProps) =>
{
    return (
    <div>
        <div className="title-section">
            <h1>{title}</h1>
        </div>
        <hr />
    </div>
    );
};

export default TitleSection;