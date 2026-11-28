import { useState, useEffect } from 'react';
import { useTranslation } from "../../i18n/useTranslation";
import { NavLink, useLocation } from 'react-router-dom';
import { PATH } from "../../routes";
import { useAuthStore } from '../../store/useAuthStore';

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
    const { t } = useTranslation();
    const { pathname } = useLocation();

    const login = useAuthStore((state) => state.username) || false;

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
            title={t('nav.dash.title')}
            isOpen={openSections.includes("dash")}
            isCurrent={currentActiveKey === "dash"}
            onToggle={() => handleToggle("dash")}
            items={
            [
                { url: PATH.DASHBOARD, label: t('nav.dash.welcome') },
                { url: PATH.UPDATE, label: t('nav.dash.updates') },
                { url: PATH.STATS, label: t('nav.dash.stats') },
            ]}
        />
        {/* General */}
        <NavSection 
            title={t('nav.general.title')}
            isOpen={openSections.includes("general")}
            isCurrent={currentActiveKey === "general"}
            onToggle={() => handleToggle("general")}
            items={
            [
                { url: PATH.WEBSITE, label: t('nav.general.website') },
                { url: PATH.CONFIG, label: t('nav.general.config') },
                { url: PATH.LANG, label: t('nav.general.lang') },
            ]}
        />
        {/* Admin */}
        {login && (
        <NavSection 
            title={t('nav.admin.title')}
            isOpen={openSections.includes("admin")}
            isCurrent={currentActiveKey === "admin"}
            onToggle={() => handleToggle("admin")}
            items={
            [
                { url: PATH.ADMIN, label: t('nav.admin.profile') },
                { url: PATH.ADMIN_TPL, label: t('nav.admin.tpl') },
                { url: PATH.ADMIN_PAGE, label: t('nav.admin.pages') },
                { url: PATH.ADMIN_LAYOUT, label: t('nav.admin.layouts') },
                { url: PATH.ADMIN_COM, label: t('nav.admin.com') },
                { url: PATH.ADMIN_FORM, label: t('nav.admin.forms') },
                { url: PATH.ADMIN_MEDIA, label: t('nav.admin.media') },
                { url: PATH.ADMIN_ICON, label: t('nav.admin.icon') },
            ]}
        />
        )}
        {/* Colors */}
        <NavSection 
            url={PATH.COLOR} 
            isCurrent={currentActiveKey === "colors"}
            title={t('nav.colors.title')} 
        />
        {/* Typography */}
        <NavSection 
            url={PATH.TYPO} 
            isCurrent={currentActiveKey === "typo"}
            title={t('nav.typo.title')} 
        />
        {/* Media */}
        <NavSection 
            title={t('nav.media.title')}
            isOpen={openSections.includes("media")}
            isCurrent={currentActiveKey === "media"}
            onToggle={() => handleToggle("media")}
            items={
            [
                { url: PATH.MEDIA, label: t('nav.media.list') },
                { url: PATH.MEDIA_ADD, label: t('nav.media.add') },
            ]}
        />
        {/* Icons */}
        <NavSection 
            title={t('nav.icons.title')}
            isOpen={openSections.includes("icons")}
            isCurrent={currentActiveKey === "icons"}
            onToggle={() => handleToggle("icons")}
            items={
            [
                { url: PATH.ICON, label: t('nav.icons.list') },
                { url: PATH.ICON_ADD, label: t('nav.icons.add') },
            ]}
        />
        {/* Pages */}
        <NavSection 
            url={PATH.PAGES} 
            isCurrent={currentActiveKey === "pages"}
            title={t('nav.pages.title')} 
        />
        {/* Layout */}
        <NavSection
            url={PATH.LAYOUT}
            isCurrent={currentActiveKey === "layouts"}
            title={t('nav.layouts.title')} 
        />
        {/* Components */}
        <NavSection 
            url={PATH.COMPONENT} 
            isCurrent={currentActiveKey === "components"}
            title={t('nav.components.title')} 
        />
        {/* Forms */}
        <NavSection
            url={PATH.FORM} 
            isCurrent={currentActiveKey === "forms"}
            title={t('nav.forms.title')} 
        />
        {/* Project */}
        <NavSection 
            title={t('nav.project.title')}
            isOpen={openSections.includes("project")}
            isCurrent={currentActiveKey === "project"}
            onToggle={() => handleToggle("project")}
            items={
            [
                { url: PATH.DOWNLOAD, label: t('nav.project.download') },
                { url: PATH.EXPORT, label: t('nav.project.export') },
                { url: PATH.IMPORT, label: t('nav.project.import') },
            ]}
        />
    </ul></nav>
    );
};

export default DashboardNav;