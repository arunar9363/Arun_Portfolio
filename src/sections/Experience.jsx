import SectionHeading from '../components/SectionHeading.jsx';

export default function Experience() {
    return (
        <>
            <SectionHeading id="experience-title" title="Experience" />
            <ScrollReveal as="article" className="experience-entry" aria-labelledby="ethara-title" data-cursor-surface="glow">
                <div className="experience-overview">
                    <div>
                        <h3 id="ethara-title">Ethara AI</h3>
                        <p className="experience-role">Software Engineer / AI-ML Data Specialist</p>
                        <p className="experience-meta">
                            Gurugram, India <span aria-hidden="true">·</span>{' '}
                            <time dateTime="2026-05">May 2026</time>–<time dateTime="2026-11">Nov 2026</time>
                        </p>
                        <p className="experience-intro">
                            My work covered tool-calling infrastructure, structured training data, and response workflows for language and vision-language models.
                        </p>
                    </div>
                    <dl className="experience-metrics">
                        <div data-cursor-surface="tilt">
                            <dt>Performance score</dt>
                            <dd>85.3</dd>
                        </div>
                        <div data-cursor-surface="tilt">
                            <dt>Rank among 950+ contributors</dt>
                            <dd>7th</dd>
                        </div>
                    </dl>
                </div>
                <div className="experience-details">
                    <div>
                        <h4>MCP harness engineering</h4>
                        <p>Built a harness for Model Context Protocol (MCP) tool calling and implemented a lightweight server to support tool execution.</p>
                    </div>
                    <div>
                        <h4>Structured data processing</h4>
                        <p>Transformed structured training data and resolved mismatched entities across large datasets to keep records consistent.</p>
                    </div>
                    <div>
                        <h4>Prompt and response refinement</h4>
                        <p>Refined task prompts and model responses, and classified recurring errors to guide revisions.</p>
                    </div>
                    <div>
                        <h4>Annotation and metadata validation</h4>
                        <p>Checked annotations for consistency and verified semantic metadata as part of human-in-the-loop training data workflows.</p>
                    </div>
                </div>
            </ScrollReveal>
        </>
    );
}
import ScrollReveal from '../components/ScrollReveal.jsx';
