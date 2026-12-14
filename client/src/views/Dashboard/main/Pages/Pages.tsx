import TitleSection from "../../../../components/common/TitleSection/TitleSection";
import { useTranslation } from "../../../../i18n/useTranslation";

const PagesView = () =>
{
    const { t } = useTranslation();
    const p = "page";

    return (
    <div id="lang-config">
        <TitleSection title={t(`${p}.title`)} />
    </div>
    );
};

export default PagesView;