import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { PATH } from "../../routes";
import { getLogin } from '../../store/utils/auth';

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

const DashboardNav = () =>
{
    const { pathname } = useLocation();

    const login = getLogin();

    /* Open sections */
    const getCurrentActiveSection = (): string | null =>
    {    
        const isKey = (...paths: string[]): boolean => paths.includes(pathname);

        if (isKey(PATH.DASHBOARD, PATH.STATS, PATH.UPDATE)) return "dash";
        if (isKey(PATH.WEBSITE, PATH.CONFIG, PATH.LANG)) return "general";
        if (isKey(PATH.COLOR)) return "colors";
        if (isKey(PATH.TYPO)) return "typo";
        if (isKey(PATH.MEDIA, PATH.MEDIA_ADD)) return "media";
        if (isKey(PATH.ICON, PATH.ICON_ADD)) return "icons";
        if (isKey(PATH.PAGES)) return "pages";
        if (isKey(PATH.LAYOUT)) return "layouts";
        if (isKey(PATH.COMPONENT)) return "components";
        if (isKey(PATH.FORM)) return "forms";
        if (isKey(PATH.SAVE, PATH.DOWNLOAD, PATH.EXPORT, PATH.IMPORT)) 
            return "project";
        if (isKey(PATH.ADMIN, PATH.ADMIN_TPL, PATH.ADMIN_PAGE, PATH.ADMIN_LAYOUT, PATH.ADMIN_FORM, PATH.ADMIN_COM, PATH.ADMIN_MEDIA, PATH.ADMIN_ICON)) 
            return "admin";
        return null;
    };

    /* Current section */
    const currentActiveKey: string | null = getCurrentActiveSection();

    /* Sections state */
    const [openSections, setOpenSections] = useState<string[]>(() =>
    {
        return currentActiveKey ? [currentActiveKey] : [];
    })

    useEffect(() =>
    {
        if (currentActiveKey)
        {
            setOpenSections(prev => 
                prev.includes(currentActiveKey) ? prev : [...prev, currentActiveKey])
        }
    }, [pathname]);

    /* Open and close sections */
    const handleToggle = (sectionKey: string) =>
    {
        /* Avoid current section */
        if (sectionKey === currentActiveKey) return ;

        setOpenSections(prev => 
            prev.includes(sectionKey) ? 
            prev.filter(key => key !== sectionKey) : 
            [...prev, sectionKey]
        );
    };

    return (
    <nav id='nav-dashboard' className='scroll'><ul>
        {/* Dashboard */}
        <NavSection
            title="Dashboard"
            isOpen={openSections.includes("dash")}
            isCurrent={currentActiveKey === "dash"}
            onToggle={() => handleToggle("dash")}
            items={
            [
                { url: PATH.DASHBOARD, label: "Welcome" },
                { url: PATH.UPDATE, label: "Updates" },
                { url: PATH.STATS, label: "Stats" },
            ]}
        />
        {/* General */}
        <NavSection 
            title="General"
            isOpen={openSections.includes("general")}
            isCurrent={currentActiveKey === "general"}
            onToggle={() => handleToggle("general")}
            items={
            [
                { url: PATH.WEBSITE, label: "Website" },
                { url: PATH.CONFIG, label: "Configuration" },
                { url: PATH.LANG, label: "Languages" },
            ]}
        />
        {/* Admin */}
        {login && (
        <NavSection 
            title="Admin"
            isOpen={openSections.includes("admin")}
            isCurrent={currentActiveKey === "admin"}
            onToggle={() => handleToggle("admin")}
            items={
            [
                { url: PATH.ADMIN, label: "Profile" },
                { url: PATH.ADMIN_TPL, label: "Templates" },
                { url: PATH.ADMIN_PAGE, label: "Pages" },
                { url: PATH.ADMIN_LAYOUT, label: "Layouts" },
                { url: PATH.ADMIN_COM, label: "Components" },
                { url: PATH.ADMIN_FORM, label: "Forms" },
                { url: PATH.ADMIN_MEDIA, label: "Images" },
                { url: PATH.ADMIN_ICON, label: "Icons" },
            ]}
        />
        )}
        {/* Colors */}
        <NavSection 
            url={PATH.COLOR} 
            isCurrent={currentActiveKey === "colors"}
            title="Colors" 
        />
        {/* Typography */}
        <NavSection 
            url={PATH.TYPO} 
            isCurrent={currentActiveKey === "typo"}
            title="Typography" 
        />
        {/* Media */}
        <NavSection 
            title="Media"
            isOpen={openSections.includes("media")}
            isCurrent={currentActiveKey === "media"}
            onToggle={() => handleToggle("media")}
            items={
            [
                { url: PATH.MEDIA, label: "Image gallery" },
                { url: PATH.MEDIA_ADD, label: "Add images" },
            ]}
        />
        {/* Icons */}
        <NavSection 
            title="Icons"
            isOpen={openSections.includes("icons")}
            isCurrent={currentActiveKey === "icons"}
            onToggle={() => handleToggle("icons")}
            items={
            [
                { url: PATH.ICON, label: "Icon gallery" },
                { url: PATH.ICON_ADD, label: "Add icon" },
            ]}
        />
        {/* Pages */}
        <NavSection 
            url={PATH.PAGES} 
            isCurrent={currentActiveKey === "pages"}
            title="Pages" 
        />
        {/* Layout */}
        <NavSection
            url={PATH.LAYOUT}
            isCurrent={currentActiveKey === "layouts"}
            title="Layouts" 
        />
        {/* Components */}
        <NavSection 
            url={PATH.COMPONENT} 
            isCurrent={currentActiveKey === "components"}
            title="Components" 
        />
        {/* Forms */}
        <NavSection
            url={PATH.FORM} 
            isCurrent={currentActiveKey === "forms"}
            title="Forms" 
        />
        {/* Project */}
        <NavSection 
            title="Project"
            isOpen={openSections.includes("project")}
            isCurrent={currentActiveKey === "project"}
            onToggle={() => handleToggle("project")}
            items={
            [
                { url: PATH.DOWNLOAD, label: "Download" },
                { url: PATH.EXPORT, label: "Export" },
                { url: PATH.IMPORT, label: "Import" },
            ]}
        />
    </ul></nav>
    );
};

export default DashboardNav;