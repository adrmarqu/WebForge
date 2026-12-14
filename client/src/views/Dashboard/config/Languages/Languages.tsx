import TitleSection from "../../../../components/common/TitleSection/TitleSection";
import { useTranslation } from "../../../../i18n/useTranslation";

const LanguagesView = () =>
{
    const { t } = useTranslation();
    const l = "lang";

    return (
    <div id="lang-config">
        <TitleSection title={t(`${l}.title`)} />
    </div>
    );
};

export default LanguagesView;