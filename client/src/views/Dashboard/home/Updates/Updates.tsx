import TitleSection from '../../../../components/common/TitleSection/TitleSection';
import { useTranslation } from '../../../../i18n/useTranslation';
import './Updates.scss'

const UpdatesView = () =>
{
    const { t } = useTranslation();

    const u = "updates";

    return (
    <>
    <TitleSection title={t(`${u}.title`)} />
    </>
    );
};

export default UpdatesView;