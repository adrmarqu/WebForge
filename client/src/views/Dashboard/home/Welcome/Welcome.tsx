import { useTranslation } from "../../../../i18n/useTranslation";

const WelcomeView = () =>
{
    const { t } = useTranslation()

    return (
    <>
    <div>
        <h1>{t('')}</h1>
        <p></p>
    </div>
    </>
    );
};

export default WelcomeView;