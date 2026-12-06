import ResumeButton from '../components/ResumeButton.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { timeline } from '../portfolioData.js';

function TimelineItem({ item }) {
    return (
        <ScrollReveal className="timeline-item" from="up" data-cursor-surface="tilt">
            <div className="tl-icon"><i className={item.icon} aria-hidden="true" /></div>
            <p className="tl-duration">{item.duration}</p>
            <h4>{item.title}</h4>
            <p className="timeline-org">{item.organization}</p>
            <p>{item.description}</p>
        </ScrollReveal>
    );
}

export default function About() {
    return (
        <>
            <SectionHeading id="about-title" title="About me" />
            <ScrollReveal className="about-container" from="up" data-cursor-surface="glow">
                <p>
                    I’m Arun, a developer based in Gurugram. I like taking an idea that’s still a little vague and building the first version someone can actually use. I enjoy both sides of that work, from putting the interface together in React to figuring out what the API or model needs to do behind it.
                </p>
                <p>
                    I finished my B.Tech in Information Technology at Galgotias College of Engineering and Technology in 2026. Building Nyris AI got me thinking about what makes AI feedback useful. When someone uploads a resume, they need a specific suggestion they can act on and a clear reason behind it.
                </p>
                <p>
                    At Ethara AI, I spent time looking closely at model answers that sounded convincing but missed an instruction or made a claim the input couldn’t support. That experience shapes how I build now. I want to see what happens when the input is messy, and I care about giving people a way to check the answer for themselves.
                </p>
                <p>
                    I’m looking for a full-stack or AI engineering role where I can own a feature through to release and learn from the people who use it.
                </p>
                <ResumeButton />
            </ScrollReveal>
            <h3 className="stat-title">Timeline</h3>
            <div className="timeline">
                {timeline.map(item => <TimelineItem key={item.title} item={item} />)}
            </div>
        </>
    );
}
