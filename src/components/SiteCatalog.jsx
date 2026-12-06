import { useEffect, useRef, useState } from 'react';

const destinations = [
    ['home', 'Home'],
    ['about', 'About'],
    ['experience', 'Experience'],
    ['capabilities', 'Capabilities'],
    ['projects', 'Projects'],
    ['certifications', 'Certifications'],
    ['services', 'Services'],
    ['contact', 'Contact'],
];

export default function SiteCatalog({ projectPage, lightMode, onToggleTheme }) {
    const linkPrefix = projectPage ? './' : '';
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState(projectPage ? 'projects' : 'home');
    const [menuOpen, setMenuOpen] = useState(false);
    const headerRef = useRef(null);
    const menuButtonRef = useRef(null);

    useEffect(() => {
        const sections = projectPage ? [] : destinations.slice(1)
            .map(([id]) => document.getElementById(id))
            .filter(Boolean);
        let frame = 0;

        function update() {
            frame = 0;
            setScrolled(window.scrollY > 24);
            if (projectPage) return;

            const readingLine = window.innerHeight * .34;
            let sectionId = 'home';
            for (const section of sections) {
                if (section.getBoundingClientRect().top > readingLine) break;
                sectionId = section.id;
            }
            setActiveSection(sectionId);
        }

        function scheduleUpdate() {
            if (!frame) frame = window.requestAnimationFrame(update);
        }

        update();
        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate);
        return () => {
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
            window.cancelAnimationFrame(frame);
        };
    }, [projectPage]);

    useEffect(() => {
        if (!menuOpen) return;

        function closeOnOutsidePress(event) {
            if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
        }

        document.addEventListener('pointerdown', closeOnOutsidePress);
        return () => document.removeEventListener('pointerdown', closeOnOutsidePress);
    }, [menuOpen]);

    function handleKeyDown(event) {
        if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            menuButtonRef.current?.focus();
        }
    }

    return (
        <header ref={headerRef} className={scrolled ? 'catalog-header is-scrolled' : 'catalog-header'} onKeyDown={handleKeyDown}
            data-cursor-surface="glow">
            <div className="catalog-inner">
                <button ref={menuButtonRef} type="button" className="catalog-toggle" aria-expanded={menuOpen}
                    aria-controls="portfolio-catalog" onClick={() => setMenuOpen(open => !open)}>
                    <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
                    Menu
                </button>
                <nav id="portfolio-catalog" className={menuOpen ? 'catalog-nav is-open' : 'catalog-nav'} aria-label="Portfolio catalog">
                    <ul className="catalog-links">
                        {destinations.map(([id, label]) => (
                            <li key={id}>
                                <a href={`${linkPrefix}#${id}`} onClick={() => setMenuOpen(false)}
                                    aria-current={activeSection === id ? 'location' : undefined}>{label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <button type="button" className="theme-btn" onClick={onToggleTheme}>
                    <span aria-hidden="true">{lightMode ? '☾' : '☀'}</span>
                    {lightMode ? 'Dark mode' : 'Light mode'}
                </button>
            </div>
        </header>
    );
}

