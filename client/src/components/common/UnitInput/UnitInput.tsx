import { useState } from "react";
import type { NumberType } from "../../../store/types/config";

interface UnitInputProps
{
    value?: NumberType
    type: string;
    onChange: (value: number, unit: string) => void;
};

const UnitInput = ({value = {nbr: 0, unit: "none"}, type, onChange}: UnitInputProps)=>
{
    const UNIT_GROUPS =
    {
        max_width: ["px", "rem", "%", "ch", "none"],
        padding: ["px", "rem", "em", "%"],
        height: ["px", "rem", "%", "vh", "dvh", "auto"]
    };
    type UnitGroupKey = keyof typeof UNIT_GROUPS;

    // Type nn exists
    if (!Object.hasOwn(UNIT_GROUPS, type)) return null;

    const unitMap = UNIT_GROUPS[type as UnitGroupKey];
    const unit: string = value.unit || "none";
    const num: number = value.nbr || 0;

    const isDisabled = (): boolean => unit === "none" || unit === "auto";

    const [inputDisabled, setInputDisabled] = useState<boolean>(isDisabled());
    
    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) =>
        onChange(Number(e.target.value), unit);

    const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) =>
    {
        setInputDisabled(isDisabled());
        onChange(num, e.target.value);
    };

    return (
    <div>
        <input
            type="number"
            disabled={!inputDisabled}
            value={num}
            onChange={handleInput}

        />

        <select value={unit} onChange={handleSelect}>

            {unitMap.map((opt) =>
            (
                <option key={opt} value={opt}>
                    {opt}
                </option>
            ))}
        </select>
    </div>
    );
};

export default UnitInput;