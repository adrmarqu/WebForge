import { NavLink } from "react-router-dom";
import { PATH } from "../../../../routes";
import Icon from "../../../common/Icon/Icon";
import { useAppStore } from "../../../../store/useAppStore";

const HeaderDash = () =>
{
    const favicon = useAppStore((state) => state.config.favicon);
    const webName = useAppStore((state) => state.website.name);

    return (
    <header id="header-dash">
        {/* Left part */}
        <div>
            <NavLink to={PATH.DASHBOARD}>
                <Icon src="/favicon.png" alt="Logo WebForge" />
            </NavLink>
            <NavLink to={PATH.PREVIEW}>
                <Icon src={favicon ?? "/favicon.png"} alt="Logo WebForge" />
                {webName ?? "WebForge"}
            </NavLink>
        </div>
        {/* Right part - Admin */}
        
        {/* Parte izquierda */}
            {/* Logo -> te lleva a /dashboard/welcome */}
            {/* Logo + Website -> El logo sera el favicon y el website el nombre de la web, te lleva a /preview */}
        {/* Parte derecha - Solo admin */}
            {/* Hola, usuario -> usuario es el nombre de usuario y es un dropdown */}
            {/* Dropdown */}
                {/* Ajustes -> Cambiar nombre de usuario, Cambiar password, Eliminar cuenta */}
                {/* Logout */}        
    </header>
    );
};

export default HeaderDash;