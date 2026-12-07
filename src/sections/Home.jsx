import { useEffect, useState } from 'react';
import profileImage from '../../img/Arun.png';
import ResumeButton from '../components/ResumeButton.jsx';

const roles = ['A Software Engineer', 'AI Developer'];

function RoleText() {
    const [position, setPosition] = useState({ roleIndex: 0, length: roles[0].length, deleting: false });
    const { roleIndex, length, deleting } = position;
    const role = roles[roleIndex];

    useEffect(() => {
        let delay = deleting ? 60 : 100;
        let next = { roleIndex, length: length + (deleting ? -1 : 1), deleting };

        if (!deleting && length === role.length) {
            delay = 1800;
            next = { roleIndex, length: length - 1, deleting: true };
        } else if (deleting && length === 0) {
            delay = 400;
            next = { roleIndex: (roleIndex + 1) % roles.length, length: 1, deleting: false };
        } else if (length === 0) {
            delay = 1500;
        }

        const timeout = setTimeout(() => setPosition(next), delay);
        return () => clearTimeout(timeout);
    }, [role, roleIndex, length, deleting]);

    return <span className="role-text">{role.slice(0, length)}</span>;
}

export default function Home() {
    return (
        <div className="header-content">
            <div className="left-header">
                <figure className="image" data-cursor-surface="tilt">
                    <img src={profileImage} alt="Arun Pratap Singh" />
                </figure>
            </div>
            <div className="right-header">
                <h1 id="home-title" className="name">Arun Pratap Singh</h1>
                <RoleText />
                <p>
                    I build AI applications end to end, including the infrastructure that lets models use tools. At Ethara AI, I built an MCP tool-calling harness and a lightweight server. My projects match resumes to job descriptions, summarize health reports, and analyze sentiment across text, audio, and video.
                </p>
                <div className="hero-actions" data-cursor-surface="glow">
                    <ResumeButton />
                    <a className="hero-project-link" href="#projects">
                        View projects <span aria-hidden="true">↘</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
