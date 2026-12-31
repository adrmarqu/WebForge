import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getLogin } from '../../../store/useAuthStore';
import { PATH } from '../../../router/routes';
import './Nav.scss';

function Nav()
{
    const { pathname } = useLocation();
    const login = getLogin();

    // Nav sections data
    const NAV_SECTIONS = 
    [
        {
            key: "home",
            label: "Dashboard",
            items:
            [
                { label: "Welcome", to: PATH.PANEL.WELCOME },
                { label: "Updates", to: PATH.PANEL.UPDATE },
                { label: "Stats", to: PATH.PANEL.STAT },
            ],
        },
        {
            key: "config",
            label: "General",
            items:
            [
                { label: "Website", to: PATH.PANEL.WEBSITE },
                { label: "Configuration", to: PATH.PANEL.CONFIG },
                { label: "Languages", to: PATH.PANEL.LANG },
            ],
        },
        {
            key: "admin",
            label: "Admin",
            items:
            [
                { label: "Profile", to: PATH.PANEL.ADMIN.PROFILE },
                { label: "Templates", to: PATH.PANEL.ADMIN.TPL },
                { label: "Pages", to: PATH.PANEL.ADMIN.PAGE },
                { label: "Layouts", to: PATH.PANEL.ADMIN.LAYOUT },
                { label: "Components", to: PATH.PANEL.ADMIN.COMPONENT },
                { label: "Forms", to: PATH.PANEL.ADMIN.FORM },
                { label: "Images", to: PATH.PANEL.ADMIN.MEDIA },
                { label: "Icons", to: PATH.PANEL.ADMIN.ICON },
                { label: "Colors", to: PATH.PANEL.ADMIN.COLOR },
                { label: "Typography", to: PATH.PANEL.ADMIN.TYPO }
            ],
        },
        {
            key: "styles",
            label: "Theme",
            items:
            [
                { label: "Colors", to: PATH.PANEL.COLOR },
                { label: "Typography", to: PATH.PANEL.TYPO },
                { label: "Presets", to: PATH.PANEL.PRESET },
            ],
        },
        {
            key: "media",
            label: "Media",
            items:
            [
                { label: "Images", to: PATH.PANEL.MEDIA },
                { label: "Icons", to: PATH.PANEL.ICON },
            ],
        },
        {
            key: "builder",
            label: "Builder",
            items:
            [
                { label: "Pages", to: PATH.PANEL.PAGE },
                { label: "Layouts", to: PATH.PANEL.LAYOUT },
                { label: "Components", to: PATH.PANEL.COMPONENT },
                { label: "Forms", to: PATH.PANEL.FORM },
            ],
        },
        {
            key: "project",
            label: "Project",
            items:
            [
                { label: "Download", to: PATH.PANEL.END },
                { label: "Export", to: PATH.PANEL.EXPORT },
                { label: "Import", to: PATH.PANEL.IMPORT },
                { label: "Change template", to: PATH.PANEL.RESET },
            ],
        }
    ];
            
    // Get current section where you are
    const getCurrentActiveSection = (pathname: string): string =>
    {
        const match = NAV_SECTIONS.find(section => 
            section.items.some(item => item.to === pathname));

        return match ? match.key : "home";
    };

    // Current section
    const currentActiveKey = getCurrentActiveSection(pathname);

    // Sections opened and closed
    const [openSections, setOpenSections] = useState<string[]>(() =>
    {
        return currentActiveKey ? [currentActiveKey] : [];
    })

    // When change section, if the new section is closed then opened
    useEffect(() =>
    {
        if (currentActiveKey)
        {
            setOpenSections(prev => 
                prev.includes(currentActiveKey) ? prev : [...prev, currentActiveKey])
        }
    }, [pathname]);

    // Open and close sections, except the current section
    const handleToggle = (sectionKey: string) =>
    {
        if (sectionKey === currentActiveKey) return ;

        setOpenSections(prev => 
            prev.includes(sectionKey) ? 
            prev.filter(key => key !== sectionKey) : 
            [...prev, sectionKey]
        );
    };

    return (
    <nav className="nav scroll hide total-height">
        <ul>
            {NAV_SECTIONS
            // Don't show admin if you are not loggued
            .filter(section => section.key !== "admin" || login)
            .map(section =>
            {
                // Open
                const isOpen = openSections.includes(section.key);
                // Current
                const isActive = currentActiveKey === section.key;

                return (
                <li key={section.key}>
                    <Btn
                        onClick={() => handleToggle(section.key)}
                        variant={`btn-section ${isActive ? "is-active" : ""}`}
                    >
                        <span>{section.label}</span>
                        {!isActive && 
                        <span className={`arrow ${isOpen ? 'open' : ''}`}>▼</span>}
                    </Btn>

                    {isOpen && (
                    <ul className='nav-list'>
                        {section.items.map(item =>
                        (
                            <li key={item.label}>
                                <Link to={item.to} variant="nav-item">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    )}
                </li>
            )})}
        </ul>
    </nav>
    );
}

export default Nav;

import { NavLink } from 'react-router-dom';
import Btn from '../../../components/common/Btn/Btn';
import Link from '../../../components/common/Link/Link';


interface SubItem
{
    url: string;
    label: string;
};

interface NavSectionProps
{
    url?: string;
    title: string;
    isCurrent?: boolean;
    isOpen?: boolean;
    items?: SubItem[];
    onToggle?: () => void;
};

const NavSection = ({url = "", title, isCurrent = false, isOpen = false, items = [], onToggle = () => {}}: NavSectionProps) =>
{
    const hasItems = items.length > 0;

    const handleClick = (e: React.MouseEvent) =>
    {
        if (!hasItems) return;

        e.preventDefault();
        onToggle();
    };

    return (
    <li className={`section ${isCurrent ? 'current' : ''} ${isOpen ? 'open' : ''}`}>
        {/* Title */}
        {hasItems ? (
            <div onClick={handleClick} className='title has-items'>
                <span>{title}</span>
                {/* If you are not in the section, put the arrow */}
                {!isCurrent && 
                    <span className={`arrow ${isOpen ? 'open' : ''}`}>▼</span>
                }
            </div>
        ) : (
            <NavLink to={url} className="title">{title}</NavLink>
        )}
        {/* Sub Items */}
        {hasItems && (
            <ul className='sub-items'>
                {items.map((item) => (
                <li key={item.url}>
                    <NavLink to={item.url} className={({isActive}) => `link ${isActive ? 'active' : ''}`}>
                        {item.label}
                    </NavLink>
                </li>
                ))}
            </ul>
        )}
    </li>
    )
};