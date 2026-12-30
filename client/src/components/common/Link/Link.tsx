import { Link as A } from "react-router-dom";

interface LinkProps
{
    href: string;
    children: React.ReactNode;
}

function Link({href, children}: LinkProps)
{
    
    return (
    <A to={href}>
        {children}
    </A>
    );
}

export default Link;