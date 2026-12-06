import profileImage from '../../img/Arun.png';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { linkedinUrl } from '../portfolioData.js';

const services = [
    {
        title: 'Full-stack web applications',
        icon: 'fas fa-layer-group',
        description: 'I build web apps with React, Node.js, and Express, backed by MongoDB or Firebase. I connect the interface to real data and add sign-in and access control where the product needs them.',
    },
    {
        title: 'AI Engineering',
        icon: 'fas fa-robot',
        description: 'I build LLM-powered applications and agent workflows with Python, FastAPI, and APIs such as Groq and Gemini. I use task-specific prompts and structured outputs for tools like resume analysis and health-report summarization.',
    },
    {
        title: 'Model Evaluation & Data Quality',
        icon: 'fas fa-clipboard-check',
        description: 'I evaluate language and vision-language models for factual accuracy, instruction following, and hallucinations. I also review annotations, resolve entities, and verify metadata in human-in-the-loop data workflows.',
    },
];

export default function Services() {
    return (
        <>
            <SectionHeading id="services-title" title="Services" />
            <ScrollReveal className="open-to-work-banner" data-cursor-surface="glow">
                <div className="otw-badge">
                    <div className="profile-ring">
                        <img src={profileImage} alt="Arun Pratap Singh" loading="lazy" />
                    </div>
                    <div className="otw-tag">#OpenToWork</div>
                </div>
                <div className="otw-content">
                    <h3>Open to AI engineering and software development roles</h3>
                    <p>LLM applications, model evaluation, and full-stack product development.</p>
                    <a href={linkedinUrl} target="_blank" rel="noopener" className="linkedin-btn">
                        <i className="fab fa-linkedin" aria-hidden="true" /> View Profile
                    </a>
                </div>
            </ScrollReveal>

            <div className="services-grid">
                {services.map(service => (
                    <ScrollReveal as="article" className="service-card" key={service.title} data-cursor-surface="tilt">
                        <div className="service-icon"><i className={service.icon} aria-hidden="true" /></div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </ScrollReveal>
                ))}
            </div>
        </>
    );
}
