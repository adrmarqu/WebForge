import './Btn.scss';

type ButtonType = "button" | "reset" | "submit";

interface ButtonProps
{
    children: React.ReactNode;
    onClick: () => void;
    type?: ButtonType;
    variant?: string;
}

function Btn({children, onClick, type = "button", variant = ""}: ButtonProps)
{
    return (
    <button
        className={`btn ${variant}`}
        onClick={onClick}
        type={type}
    >
        {children}
    </button>
    );
}

export default Btn;