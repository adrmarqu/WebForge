import TitleSection from "../../../../components/common/TitleSection/TitleSection";
import { useTranslation } from "../../../../i18n/useTranslation";

const ComponentsView = () =>
{
    const { t } = useTranslation();
    const p = "component";

    return (
    <div id="lang-config">
        <TitleSection title={t(`${p}.title`)} />
    </div>
    );
};

export default ComponentsView;