import { useState } from "react";
import { useTranslation } from "../../../../i18n/useTranslation";
import './Welcome.scss'

interface SectionProps
{
    code: string;
    children: React.ReactNode;
};

interface SubSectionProps
{
    code: string;
};

const Section = ({code, children}: SectionProps) =>
{
    const { t } = useTranslation();

    const [isOpen, setIsOpen] = useState(false);
    const handleSection = () => setIsOpen(!isOpen);

    return (
        <section className={`guide-section ${isOpen ? 'is-open' : ''}`}>
            {/* Section title + arrow */}
            <button
                type="button"
                className="section-trigger"
                onClick={handleSection}
                aria-expanded={isOpen}
            >
                <h3>{t(`welcome.${code}.title`)}</h3>
                <span className="arrow" aria-hidden="true">▼</span>
            </button>
            {/* Content */}
            {isOpen && (
            <div className="section-body">
                <p className="section-intro">{t(`welcome.${code}.intro`)}</p>
                <div className="sub-list">
                    {children}
                </div>
            </div>
            )}
        </section>
    );
};

const SubSection = ({code}: SubSectionProps) =>
{
    const { t, tList } = useTranslation();

    const content = tList(`welcome.${code}.paragraphs`);
    
    return (
        <div className="sub">
            <h4>{t(`welcome.${code}.title`)}</h4>
            <ul>
                {content.map((p, index) => ( <li key={index}><p>{p}</p></li> ))}
            </ul>
        </div>
    );
};

const WelcomeView = () =>
{
    const { t } = useTranslation();

    const sectionsInfo =
    [
        { code: 'home', sections: ['updates', 'stats']},
        { code: 'general', sections: ['website', 'config', 'lang']},
        { code: 'colors', sections: ['list', 'add']},
        { code: 'typo', sections: ['list', 'add']},
        { code: 'media', sections: ['gallery', 'add', 'add2']},
        { code: 'icons', sections: ['gallery', 'add', 'add2']},
        { code: 'pages', sections: ['list', 'add']},
        { code: 'layouts', sections: ['list', 'add']},
        { code: 'components', sections: ['list', 'add']},
        { code: 'forms', sections: ['list', 'add']},
        { code: 'project', sections: ['export', 'import']}
    ]

    return (
    <div id="welcome">
        <header id="welcome-header">
            <h1>{t('welcome.title')}</h1>
            <p className="welcome-intro">{t('welcome.intro')}</p>
        </header>
        <section id="guide">
            <div className="guide-header">
                <h2>{t('welcome.guide_title')}</h2>
                <p>{t('welcome.guide_content')}</p>
            </div>

            <div className="guide-list">
                {sectionsInfo.map((section) => (
                    <Section key={section.code} code={section.code}>
                        {section.sections.map((item, index) => (
                            <SubSection
                                key={index} 
                                code={`${section.code}.${item}`}
                            />
                        ))}
                    </Section>
                ))}
            </div>
        </section>
    </div>
    );
};

export default WelcomeView;
