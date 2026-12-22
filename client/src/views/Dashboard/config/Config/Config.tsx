import TitleSection from "../../../../components/common/TitleSection/TitleSection";
import UnitInput from "../../../../components/common/UnitInput/UnitInput";
import { useTranslation } from "../../../../i18n/useTranslation";
import { useAppStore } from "../../../../store/useAppStore";

interface OptionProps
{
    option: string;
    description?: string;
    children: React.ReactNode;
};

const OptionConfig = ({option, description = "", children}: OptionProps) =>
{
    return (
    <div>
        <div>
            <h4>{option}</h4>
            {description && <p>{description}</p>}
        </div>
        {children}
    </div>
    );
};

const ConfigView = () =>
{
    const { t } = useTranslation();
    const c = "config";

    const maxWidth = useAppStore((state) => state.config.max_width);
    
    const updateConfig = useAppStore((state) => state.updateConfig);

    const handleWidth = (value: number, unit: string) =>
        updateConfig({ max_width: { nbr: value, unit: unit }});

    return (
    <div id="website-config">
        <TitleSection title={t(`${c}.title`)} />
        <OptionConfig
            option={t(`${c}.max_width.title`)}
            description={t(`${c}.max_width.desc`)}
        >
            <UnitInput value={maxWidth} type="max_width" onChange={handleWidth}/>
        </OptionConfig>
        {/* Ancho maximo -> 1 variable */}
        {/* Padding de la web -> 4 variables */}
        {/* Fondo -> un color o una imagen */}
        {/* Typo primary -> una id */}
        {/* Typo secondary -> una id */}
        {/* Typo special -> una id */}
        {/* Breakpoints */}
    </div>
    );
};

export default ConfigView;