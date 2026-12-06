import SectionHeading from '../components/SectionHeading.jsx';
import { skillGroups } from '../portfolioData.js';

export default function Capabilities() {
    return (
        <>
            <SectionHeading id="capabilities-title" title="Capabilities"
                description="The languages, frameworks, and tools I use to build web apps and evaluate AI systems." />
            <div className="capabilities-grid">
                {skillGroups.map(({ title, skills }) => (
                    <ScrollReveal as="article" className="capability-group" key={title} data-cursor-surface="tilt">
                        <h3>{title}</h3>
                        <ul className="capability-tags">
                            {skills.map(skill => <li key={skill}>{skill}</li>)}
                        </ul>
                    </ScrollReveal>
                ))}
            </div>
        </>
    );
}
import ScrollReveal from '../components/ScrollReveal.jsx';
