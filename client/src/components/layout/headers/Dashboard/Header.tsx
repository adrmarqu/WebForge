import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { PATH } from "../../../../routes";
import { useAppStore } from "../../../../store/useAppStore";
import Icon from "../../../common/Icon/Icon";
import Button from "../../../common/Button/Button";
import { useTranslation } from "../../../../i18n/useTranslation";
import { useAuthStore } from "../../../../store/useAuthStore";

const HeaderDash = () =>
{
    const { t, changeLanguage } = useTranslation();

    const favicon = useAppStore((state) => state.config.favicon);
    const webName = useAppStore((state) => state.website.name);

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [isLangOpen, setIsLangOpen] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const login = useAuthStore((state) => state.username) || false;

    useEffect(() =>
    {
        const handleClickOutside = (e: MouseEvent): void =>
        {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node))
                setIsOpen(false);
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleDropdown = (): void => 
    {
        setIsOpen(!isOpen);
        if (!isOpen) setIsLangOpen(false);
    }

    const handleLangDropdown = (): void => setIsLangOpen(!isLangOpen);

    const handleLogout = (): void =>
    {
        /* Logout */
    };

    return (
    <header id="header-dash">
        {/* Left part */}
        <div className="header-left">
            <NavLink to={PATH.DASHBOARD} className="header-logo">
                <Icon src="/favicon.png" alt="Logo WebForge" size="sm" />
            </NavLink>
            <NavLink to={PATH.PREVIEW} className="header-site">
                <Icon src={favicon ?? "/favicon.png"} alt="Logo WebForge" size="sm" />
                <span>{webName.length > 0 ? webName : "WebForge"}</span>
            </NavLink>
        </div>
        
        {/* Right part */}
        <div className="header-right" ref={dropdownRef}>
            <Button onClick={handleDropdown}>
                {t('header.hi')}{login || t('header.guest')}
            </Button>
            {isOpen && (
            <div id="dropdown-admin">
                {/* Admin */}
                {login && (
                    <>
                        <NavLink to={PATH.ADMIN}>
                            {t('header.profile')}
                        </NavLink>
                        <Button onClick={handleLogout}>
                            {t('header.logout')}
                        </Button>
                    </>
                )}
                
                {/* Languages */}
                <Button onClick={handleLangDropdown}>
                    {t('header.langs')}
                </Button>
                {isLangOpen && (
                <>
                    <Button onClick={() => changeLanguage('en')}>
                        - {t('header.en')}
                    </Button>
                    <Button onClick={() => changeLanguage('es')}>
                        - {t('header.es')}
                    </Button>
                </>
                )}
            </div>
            )}
        </div>
    </header>
    );
};

export default HeaderDash;