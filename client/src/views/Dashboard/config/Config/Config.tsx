import TitleSection from "../../../../components/common/TitleSection/TitleSection";
import UnitInput from "../../../../components/common/Input/UnitInput";
import type { MultipleNumber } from "../../../../store/types/config";
import { useAppStore } from "../../../../store/useAppStore";

const MAX_WIDTH_DESCRIPTION =
    "Defines the maximum width of the website. This is a default value; in the editor it can be changed to a custom one.";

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
    const maxWidth = useAppStore((state) => state.config.max_width);
    const padding = useAppStore((state) => state.config.padding);
    
    const updateConfig = useAppStore((state) => state.updateConfig);

    const handleWidth = (value: number, unit: string) =>
        updateConfig({ max_width: { nbr: value, unit: unit }});

    const handlePadding = (padding: MultipleNumber) =>
        updateConfig(
        { 
            padding:
            {
                top: { nbr: padding.top.nbr, unit: padding.top.unit },
                right: { nbr: padding.right.nbr, unit: padding.right.unit },
                bottom: { nbr: padding.bottom.nbr, unit: padding.bottom.unit },
                left: { nbr: padding.left.nbr, unit: padding.left.unit },
            }
        });

    return (
    <div id="website-config">
        <TitleSection title="General configuration" />
        {/* Ancho maximo -> 1 variable */}
        <OptionConfig
            option="Max width"
            description={MAX_WIDTH_DESCRIPTION}
        >
            <UnitInput value={maxWidth} type="max_width" onChange={handleWidth}/>
        </OptionConfig>
        {/* Padding de la web -> 4 variables */}
        <OptionConfig
            option="Max width"
            description={MAX_WIDTH_DESCRIPTION}
        >
            <SquareInput value={padding} type="padding" onChange={handlePadding}/>
        </OptionConfig>
        {/* Fondo -> un color o una imagen */}
        
        {/* Typo primary -> una id */}
        {/* Typo secondary -> una id */}
        {/* Typo special -> una id */}
        {/* Breakpoints */}
        <OptionConfig
            option="Max width"
            description={MAX_WIDTH_DESCRIPTION}
        >
            <UnitInput value={maxWidth} type="max_width" onChange={handleWidth}/>
        </OptionConfig>
    </div>
    );
};

export default ConfigView;