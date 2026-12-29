import { useEffect, useRef } from "react";
import Button from "../Button/Button";

interface DialogSelectProps
{
    isOpen: boolean;
    children?: React.ReactNode;
    title: string;
    onSave: () => void;
    onCancel: () => void;
}

const DialogSelect = ({isOpen, title, children = null, onSave, onCancel}: DialogSelectProps) =>
{
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() =>
    {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) dialog.showModal();
        else if (!isOpen && dialog.open) dialog.close();
    }, [isOpen]);

    return (
        <dialog ref={dialogRef}>
            {/* Title */}
            <h4>{title}</h4><hr />
            
            {/* Content */}
            <div>{children}</div><hr />

            {/* Buttons */}
            <div>
                <Button onClick={onCancel} variant="secondary" size="sm">
                    Cancel
                </Button>
                <Button onClick={onSave} variant="primary" size="sm">
                    Select
                </Button>
            </div>
        </dialog>
    );
}
export default DialogSelect;