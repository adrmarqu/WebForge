import { NavLink } from "react-router-dom";

interface LinkProps
{
    to: string;
    children: React.ReactNode;
    className?: string;
    end?: boolean;
    variant?: string;
}

function Link({to, children, className, end = true, variant}: LinkProps)
{
    
    return (
    <NavLink
        to={to}
        end={end}
        className={({ isActive }) =>
        [
            variant,
            isActive ? "is-active" : null, 
            className
        ]
            .filter(Boolean)
            .join(" ") || undefined
        }
    >
        {children}
    </NavLink>
    );
}

export default Link;