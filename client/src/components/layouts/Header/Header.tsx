import type { ItemProps } from '../../common/Dropdown/Dropdown';
import './Header.scss';
import Dropdown from '../../common/Dropdown/Dropdown';
import Link from '../../common/Link/Link';
import Icon from '../../common/Icon/Icon';
import { PATH } from '../../../router/routes';
import TextIcon from '../../common/Icon/TextIcon';

interface HeaderProps
{
    // Central element
    children?: React.ReactNode;
    // Link
    link?: string;
    linkLabel?: string;
    src?: string;
    alt?: string;
    title?: string;
    // Dropdown
    dropLabel?: string;
    items?: ItemProps[];
};

function Header({children, link, linkLabel, dropLabel, items = [], src, alt, title = alt}: HeaderProps)
{
    return (
    <header>
        {/* Logo */}
        <Link href={PATH.PANEL.WELCOME}>
            <Icon src="/favicon.png" alt="Dashboard Home" />
        </Link>

        {/* Link with icon */}
        {link && linkLabel && src && alt &&
            <Link href={link}>
                <TextIcon src={src} alt={alt} title={title}>
                    {linkLabel}
                </TextIcon>
            </Link>
        }
        {/* Link without icon */}
        {link && linkLabel && !src && <Link href={link}>{linkLabel}</Link>}

        {/* Central object */}
        {children}

        {/* Dropdown */}
        {dropLabel && items && <Dropdown dropLabel={dropLabel} items={items} />}
    </header>
    );
}

export default Header;