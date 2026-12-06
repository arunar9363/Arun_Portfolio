import { useEffect, useRef, useState } from 'react';

export default function useReveal() {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (typeof IntersectionObserver === 'undefined') {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true);
                observer.disconnect();
            }
        }, { rootMargin: '0px 0px -32px 0px' });
        observer.observe(ref.current);

        return () => observer.disconnect();
    }, []);

    return [ref, visible];
}
