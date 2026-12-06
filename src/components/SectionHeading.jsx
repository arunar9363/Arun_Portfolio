import ScrollReveal from './ScrollReveal.jsx';

export default function SectionHeading({ id, title, description }) {
    return (
        <ScrollReveal className="section-heading">
            <h2 id={id}>{title}</h2>
            {description && <p>{description}</p>}
        </ScrollReveal>
    );
}
