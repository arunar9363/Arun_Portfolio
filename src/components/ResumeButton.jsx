import { resumeUrl } from '../portfolioData.js';

export default function ResumeButton() {
    return (
        <div className="btn-con">
            <a href={resumeUrl} className="main-btn" target="_blank" rel="noopener">
                <span className="btn-text">View Resume</span>
                <span className="btn-icon" aria-hidden="true">↗</span>
            </a>
        </div>
    );
}
