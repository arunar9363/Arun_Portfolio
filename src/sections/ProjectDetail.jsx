import { useEffect } from 'react';
import LatestCommit from '../components/LatestCommit.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';

export default function ProjectDetail({ project }) {
    useEffect(() => {
        document.title = project ? `${project.title} | Arun Pratap Singh` : 'Project not found | Arun Pratap Singh';
    }, [project]);

    return (
        <main className="project-detail-page">
            <article className="container project-detail">
                <a className="project-back" href="./#projects"><span aria-hidden="true">←</span> Back to projects</a>
                {project ? (
                    <>
                        <p className="section-label">{project.category}</p>
                        <h1>{project.title}</h1>
                        <p className="project-lead">{project.summary}</p>
                        <div className="project-actions">
                            <a href={project.demoUrl} target="_blank" rel="noopener">Live demo <span aria-hidden="true">↗</span></a>
                            <a href={project.sourceUrl} target="_blank" rel="noopener">GitHub source <span aria-hidden="true">↗</span></a>
                        </div>
                        <LatestCommit repository={project.sourceUrl} />
                        <ScrollReveal as="figure" className="project-image" data-cursor-surface="tilt">
                            <img src={project.image} alt={project.alt} />
                        </ScrollReveal>
                        <ScrollReveal className="project-breakdown" data-cursor-surface="glow">
                            <section>
                                <h2>What I built</h2>
                                <ul className="project-features">
                                    {project.description.map(({ title, text }) => (
                                        <li key={title}>
                                            <h3>{title}</h3>
                                            <p>{text}</p>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                            <section>
                                <h2>Tech stack</h2>
                                <ul className="project-stack">
                                    {project.stack.split(', ').map(technology => <li key={technology}>{technology}</li>)}
                                </ul>
                            </section>
                        </ScrollReveal>
                    </>
                ) : (
                    <h1>Project not found</h1>
                )}
            </article>
        </main>
    );
}
