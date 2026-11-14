import { useState } from "react";
import { NavLink } from "react-router-dom";
import { PATH } from "../../../../routes";
import { useAppStore } from "../../../../store/useAppStore";
import Icon from "../../../common/Icon/Icon";
import Button from "../../../common/Button/Button";
import { useTranslation } from "../../../../i18n/useTranslation";
import './Header.scss';

const HeaderDash = () =>
{
    const { t, lang, changeLanguage } = useTranslation();

    const favicon = useAppStore((state) => state.config.favicon);
    const webName = useAppStore((state) => state.website.name);
    const login: string | null = "Adria";

    const [isOpen, setIsOpen] = useState<boolean>(false);

    const handleDropdown = (): void => setIsOpen(!isOpen);

    const handleLogout = (): void =>
    {
        /* Logout */
    };

    return (
    <header id="header-dash">
        {/* Left part */}
        <div>
            <NavLink to={PATH.DASHBOARD}>
                <Icon src="/favicon.png" alt="Logo WebForge" />
            </NavLink>
            <NavLink to={PATH.PREVIEW}>
                <Icon src={favicon ?? "/favicon.png"} alt="Logo WebForge" />
                {webName.length > 0 ? webName : "WebForge"}
            </NavLink>
        </div>
        
        {/* Right part - Admin */}
        {login && (
        <div>
            <Button onClick={handleDropdown}>
                {t('header.dash.hi')}{login}
            </Button>
            {isOpen && (
            <div id="dropdown-admin">
                <NavLink to={PATH.PROFILE}>
                    {t('header.dash.profile')}
                </NavLink>
                <Button onClick={handleLogout}>
                    {t('header.dash.logout')}
                </Button>
            </div>
            )}
        </div>
        )}
    </header>
    );
};

export default HeaderDash;