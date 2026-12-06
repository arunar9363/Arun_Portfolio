import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { certifications, projects } from '../portfolioData.js';

const allProjects = 'All projects';
const categories = [allProjects, ...new Set(projects.map(project => project.category))];

export function Projects() {
    const [category, setCategory] = useState(allProjects);
    const filteredProjects = category === allProjects ? projects : projects.filter(project => project.category === category);

    return (
        <>
            <SectionHeading id="projects-title" title="Projects"
                description="Full-stack applications, AI tools, and machine learning projects. Open a project to see how I built it." />
            <div className="project-filters" role="group" aria-label="Filter projects">
                {categories.map(name => (
                    <button type="button" key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>
                        {name}
                    </button>
                ))}
            </div>
            <div className="showcase-grid">
                {filteredProjects.map(project => (
                    <ScrollReveal as="article" className="project-item" key={project.id}>
                        <a className="showcase-link" href={`?project=${project.id}`} data-cursor-surface="tilt">
                            <div className="showcase-image">
                                <img src={project.image} alt="" loading="lazy" />
                                <ul className="showcase-preview" aria-hidden="true">
                                    {project.stack.split(', ').slice(0, 3).map(technology => (
                                        <li key={technology}>{technology}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="showcase-body">
                                <p className="gallery-category">{project.category}</p>
                                <h3>{project.title}</h3>
                                <p className="showcase-summary">{project.summary}</p>
                                <span className="showcase-action" aria-hidden="true">
                                    View project <span className="showcase-arrow">↗</span>
                                </span>
                            </div>
                        </a>
                    </ScrollReveal>
                ))}
            </div>
        </>
    );
}

export function Certifications() {
    return (
        <>
            <SectionHeading id="certifications-title" title="Certifications" />
            <div className="showcase-grid">
                {certifications.map(certificate => (
                    <ScrollReveal as="article" className="cert-item" key={certificate.title}>
                        <a className="showcase-link" href={certificate.certificateUrl} target="_blank" rel="noopener"
                            data-cursor-surface="tilt">
                            <div className="showcase-image">
                                <img src={certificate.image} alt="" loading="lazy" />
                            </div>
                            <div className="showcase-body">
                                <h3>{certificate.title}</h3>
                                <p className="showcase-summary">{certificate.description.join(' ')}</p>
                                <span className="showcase-action" aria-hidden="true">
                                    View certificate <span className="showcase-arrow">↗</span>
                                </span>
                            </div>
                        </a>
                    </ScrollReveal>
                ))}
            </div>
        </>
    );
}
