import { useEffect, useLayoutEffect, useState } from 'react';
import CursorEffects from './components/CursorEffects.jsx';
import SiteCatalog from './components/SiteCatalog.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import About from './sections/About.jsx';
import Capabilities from './sections/Capabilities.jsx';
import Contact from './sections/Contact.jsx';
import Experience from './sections/Experience.jsx';
import Home from './sections/Home.jsx';
import ProjectDetail from './sections/ProjectDetail.jsx';
import Services from './sections/Services.jsx';
import { Certifications, Projects } from './sections/Showcase.jsx';
import { projects } from './portfolioData.js';

const themeKey = 'portfolio-theme';

function readLightMode() {
    try {
        return (localStorage.getItem(themeKey) ?? sessionStorage.getItem(themeKey)) === 'light';
    } catch {
        return false;
    }
}

function Portfolio() {
    useLayoutEffect(() => {
        const target = document.getElementById(window.location.hash.slice(1));
        target?.scrollIntoView({ behavior: 'instant' });
    }, []);

    return (
        <main>
            <section className="header" aria-labelledby="home-title">
                <Home />
            </section>
            <section id="about" className="container" aria-labelledby="about-title">
                <About />
            </section>
            <section id="experience" className="container" aria-labelledby="experience-title">
                <Experience />
            </section>
            <section id="capabilities" className="container" aria-labelledby="capabilities-title">
                <Capabilities />
            </section>
            <div className="work-gallery">
                <section id="projects" className="container" aria-labelledby="projects-title">
                    <Projects />
                </section>
                <section id="certifications" className="container" aria-labelledby="certifications-title">
                    <Certifications />
                </section>
            </div>
            <section id="services" className="container" aria-labelledby="services-title">
                <Services />
            </section>
            <section id="contact" className="contact-section" aria-labelledby="contact-title">
                <Contact />
            </section>
        </main>
    );
}

export default function App() {
    const [lightMode, setLightMode] = useState(readLightMode);
    const projectId = new URLSearchParams(window.location.search).get('project');
    const project = projects.find(item => item.id === projectId);

    useLayoutEffect(() => {
        document.documentElement.classList.toggle('light-mode', lightMode);
        try {
            localStorage.setItem(themeKey, lightMode ? 'light' : 'dark');
        } catch {
            // The theme still applies when storage is unavailable.
        }
    }, [lightMode]);

    useEffect(() => {
        const syncTheme = () => setLightMode(readLightMode());
        window.addEventListener('pageshow', syncTheme);
        window.addEventListener('storage', syncTheme);
        return () => {
            window.removeEventListener('pageshow', syncTheme);
            window.removeEventListener('storage', syncTheme);
        };
    }, []);

    return (
        <div id={projectId === null ? 'home' : undefined}>
            <CursorEffects />
            <SiteCatalog projectPage={projectId !== null} lightMode={lightMode}
                onToggleTheme={() => setLightMode(current => !current)} />
            {projectId === null ? <Portfolio /> : <ProjectDetail project={project} />}
            <SiteFooter showPortfolioCommit={projectId === null} />
        </div>
    );
}
