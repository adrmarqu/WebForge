import TitleSection from "../../../../components/common/TitleSection/TitleSection";
import { useTranslation } from "../../../../i18n/useTranslation";

const ConfigView = () =>
{
    const { t } = useTranslation();
    const c = "config";

    return (
    <div id="website-config">
        <TitleSection title={t(`${c}.title`)} />
    </div>
    );
};

export default ConfigView;