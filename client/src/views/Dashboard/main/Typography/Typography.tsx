import TitleSection from "../../../../components/common/TitleSection/TitleSection";
import { useTranslation } from "../../../../i18n/useTranslation";

const TypographyView = () =>
{
    const { t } = useTranslation();
    const p = "typo";

    return (
    <div id="lang-config">
        <TitleSection title={t(`${p}.title`)} />
    </div>
    );
};

export default TypographyView;