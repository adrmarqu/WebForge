import { useState } from "react";
import {
    WELCOME_GUIDE,
    WELCOME_SECTIONS,
    type GuideSection,
    type GuideSubSection,
} from "../../../../constants/welcomeGuide";
import './Welcome.scss'

const Section = ({ section }: { section: GuideSection }) =>
{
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
                <h3>{section.title}</h3>
                <span className="arrow" aria-hidden="true">▼</span>
            </button>
            {/* Content */}
            {isOpen && (
            <div className="section-body">
                <p className="section-intro">{section.intro}</p>
                <div className="sub-list">
                    {section.subsections.map((sub) => (
                        <SubSection key={sub.title} subsection={sub} />
                    ))}
                </div>
            </div>
            )}
        </section>
    );
};

const SubSection = ({ subsection }: { subsection: GuideSubSection }) =>
{
    return (
        <div className="sub">
            <h4>{subsection.title}</h4>
            <ul>
                {subsection.paragraphs.map((p, index) => (
                    <li key={index}><p>{p}</p></li>
                ))}
            </ul>
        </div>
    );
};

const WelcomeView = () =>
{
    return (
    <div id="welcome">
        <header id="welcome-header">
            <h1>{WELCOME_GUIDE.title}</h1>
            <p className="welcome-intro">{WELCOME_GUIDE.intro}</p>
        </header>
        <section id="guide">
            <div className="guide-header">
                <h2>{WELCOME_GUIDE.guideTitle}</h2>
                <p>{WELCOME_GUIDE.guideSubtitle}</p>
            </div>

            <div className="guide-list">
                {WELCOME_SECTIONS.map((section) => (
                    <Section key={section.id} section={section} />
                ))}
            </div>
        </section>
    </div>
    );
};

export default WelcomeView;
