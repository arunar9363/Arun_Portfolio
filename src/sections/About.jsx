import ResumeButton from '../components/ResumeButton.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { timeline } from '../portfolioData.js';

export default function About() {
    return (
        <>
            <SectionHeading id="about-title" title="About me" />
            <div className="about-layout">
                <ScrollReveal className="about-container" from="up" data-cursor-surface="glow">
                    <p>
                        I’m Arun, a software engineer based in Gurugram. I like building AI features people can actually use. I enjoy figuring out what context a model needs, which tools it can call, and how to make the result useful in the app.
                    </p>
                    <p>
                        At Ethara AI, I built a harness for Model Context Protocol (MCP) tool calling and a lightweight server to support tool execution. I also worked on structured training data and prompt refinement.
                    </p>
                    <p>
                        I finished my B.Tech in Information Technology at Galgotias College of Engineering and Technology in 2026. Building Nyris AI taught me to make model output actionable. The app compares a resume with a job description and suggests specific changes a candidate can make.
                    </p>
                    <p>
                        I’m looking for an AI engineering role where I can take a feature from prototype to release and learn from the people who use it.
                    </p>
                    <ResumeButton />
                </ScrollReveal>
                <ScrollReveal as="section" className="about-timeline" from="up" aria-labelledby="timeline-title">
                    <h3 id="timeline-title">Timeline</h3>
                    <ol className="timeline" role="list">
                        {timeline.map(item => (
                            <li className="timeline-item" key={item.title}>
                                <p className="timeline-date">{item.duration}</p>
                                <h4>{item.title}</h4>
                                <p className="timeline-org">{item.organization}</p>
                                <p className="timeline-description">{item.description}</p>
                            </li>
                        ))}
                    </ol>
                </ScrollReveal>
            </div>
        </>
    );
}
