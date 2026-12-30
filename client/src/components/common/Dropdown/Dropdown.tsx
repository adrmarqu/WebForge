import { useEffect, useRef, useState } from "react";
import Btn from "../Btn/Btn";
import Link from "../Link/Link";

type DropItemType = "btn" | "link";

export interface ItemProps
{
    label: string;
    type: DropItemType;
    onClick?: () => void;
    href?: string;
};

interface DropProps
{
    dropLabel: string;
    items: ItemProps[];
}

function Dropdown({dropLabel, items}: DropProps)
{
    const dropRef = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    // Close dropdown if click is outside
    useEffect(() =>
    {
        const clickOutside = (e: MouseEvent) =>
        {
            if (dropRef.current && !dropRef.current.contains(e.target as Node))
                setIsOpen(false);
        };

        document.addEventListener("mouseup", clickOutside);

        return () => { document.removeEventListener("mouseup", clickOutside); };
    }, []);

    /* Open and close dropdown with the button */
    const handleDropdown = () => setIsOpen(!isOpen);

    return (
    <div ref={dropRef}>
        <Btn onClick={handleDropdown}>{dropLabel}</Btn>
        {/* List */}
        {isOpen && (
        <ul>
            {items.map((item) => (
                <li key={item.label}>
                    {item.type === "btn" && item.onClick && (
                        <Btn onClick={item.onClick}>{item.label}</Btn>
                    )}
                    {item.type === "link" && item.href && (
                        <Link href={item.href}>{item.label}</Link>
                    )}
                </li>
            ))}
        </ul>
        )}
    </div>
    );
}

export default Dropdown;