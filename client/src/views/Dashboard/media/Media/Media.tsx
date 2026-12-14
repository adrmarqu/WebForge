import TitleSection from "../../../../components/common/TitleSection/TitleSection";
import { useTranslation } from "../../../../i18n/useTranslation";

const MediaView = () =>
{
    const { t } = useTranslation();
    const p = "image";

    return (
    <div id="lang-config">
        <TitleSection title={t(`${p}.title`)} />
    </div>
    );
};

export default MediaView;