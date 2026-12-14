import TitleSection from "../../../../components/common/TitleSection/TitleSection";
import { useTranslation } from "../../../../i18n/useTranslation";

const IconsView = () =>
{
    const { t } = useTranslation();
    const p = "icon";

    return (
    <div id="lang-config">
        <TitleSection title={t(`${p}.title`)} />
    </div>
    );
};

export default IconsView;