type ButtonType = "button" | "reset" | "submit";

interface ButtonProps
{
    children: React.ReactNode;
    onClick: () => void;
    type?: ButtonType;
}

function Btn({children, onClick, type = "button"}: ButtonProps)
{
    return (
    <button 
        onClick={onClick}
        type={type}
    >
        {children}
    </button>
    );
}

export default Btn;