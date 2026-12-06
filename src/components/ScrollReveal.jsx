import useReveal from './useReveal.js';

export default function ScrollReveal({ as: Element = 'div', className = '', from = 'right', children, ...attributes }) {
    const [ref, visible] = useReveal();

    return (
        <Element {...attributes} ref={ref} data-from={from} className={`scroll-reveal ${visible ? 'is-visible ' : ''}${className}`}>
            {children}
        </Element>
    );
}
