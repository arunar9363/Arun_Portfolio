import ContactForm from '../components/ContactForm.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import { linkedinUrl } from '../portfolioData.js';

const email = 'arunstp45@gmail.com';

const socialLinks = [
    ['LinkedIn', linkedinUrl],
    ['GitHub', 'https://github.com/arunar9363'],
    ['X', 'https://x.com/arun_1195'],
    ['Instagram', 'https://www.instagram.com/arun_ps_119'],
    ['WhatsApp', 'https://wa.me/917408868662'],
];

export default function Contact() {
    return (
        <div className="container contact-layout">
            <ScrollReveal className="contact-intro" data-cursor-surface="glow">
                <p className="section-label">Contact</p>
                <h2 id="contact-title">Let’s build something.</h2>
                <p>I’m open to full-stack and AI engineering roles, freelance projects, and collaborations.</p>
                <a className="contact-email" href={`mailto:${email}`}>{email} <span aria-hidden="true">↗</span></a>
                <p className="contact-location">Gurugram, India</p>
                <ul className="contact-socials" aria-label="Social profiles">
                    {socialLinks.map(([label, url]) => (
                        <li key={label}>
                            <a href={url} target="_blank" rel="noopener">{label}</a>
                        </li>
                    ))}
                </ul>
            </ScrollReveal>
            <ScrollReveal data-cursor-surface="glow">
                <ContactForm className="contact-form">
                    <label htmlFor="contact-name">Name</label>
                    <input id="contact-name" type="text" name="name" autoComplete="name" required />

                    <label htmlFor="contact-email">Email</label>
                    <input id="contact-email" type="email" name="email" autoComplete="email" placeholder="you@example.com" required />

                    <label htmlFor="contact-message">Message</label>
                    <textarea id="contact-message" name="message" rows="5" placeholder="Tell me about your project or role..." required />

                    <button type="submit">Send message <span aria-hidden="true">↗</span></button>
                </ContactForm>
            </ScrollReveal>
        </div>
    );
}
