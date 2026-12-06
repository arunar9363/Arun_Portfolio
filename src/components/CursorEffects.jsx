import { useEffect, useRef } from 'react';

const surfaceProperties = ['--spot-x', '--spot-y', '--tilt-x', '--tilt-y'];

export default function CursorEffects() {
    const glowRef = useRef(null);

    useEffect(() => {
        const glow = glowRef.current;
        const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
        let pointer = null;
        let surface = null;
        let frame = 0;

        function resetSurface() {
            if (!surface) return;
            surface.removeAttribute('data-cursor-active');
            for (const property of surfaceProperties) surface.style.removeProperty(property);
            surface = null;
        }

        function paint() {
            frame = 0;
            if (!pointer) return;

            const { x, y } = pointer;
            const nextSurface = document.elementFromPoint(x, y)?.closest('[data-cursor-surface]') ?? null;
            const bounds = nextSurface?.getBoundingClientRect();

            if (nextSurface !== surface) {
                resetSurface();
                surface = nextSurface;
                surface?.setAttribute('data-cursor-active', '');
            }

            glow.style.setProperty('--cursor-x', `${x}px`);
            glow.style.setProperty('--cursor-y', `${y}px`);
            glow.classList.toggle('is-visible', !surface);

            if (!surface || !bounds.width || !bounds.height) return;

            const localX = Math.min(1, Math.max(0, (x - bounds.left) / bounds.width));
            const localY = Math.min(1, Math.max(0, (y - bounds.top) / bounds.height));
            surface.style.setProperty('--spot-x', `${localX * 100}%`);
            surface.style.setProperty('--spot-y', `${localY * 100}%`);

            if (surface.dataset.cursorSurface === 'tilt') {
                surface.style.setProperty('--tilt-x', `${(.5 - localY) * 4}deg`);
                surface.style.setProperty('--tilt-y', `${(localX - .5) * 4}deg`);
            }
        }

        function schedulePaint() {
            if (pointer && !frame) frame = window.requestAnimationFrame(paint);
        }

        function track(event) {
            if (!motion.matches) return;
            if (event.pointerType !== 'mouse') {
                if (pointer) clear();
                return;
            }
            pointer = { x: event.clientX, y: event.clientY };
            schedulePaint();
        }

        function clear() {
            window.cancelAnimationFrame(frame);
            frame = 0;
            pointer = null;
            glow.classList.remove('is-visible');
            resetSurface();
        }

        function syncMotion() {
            if (!motion.matches) clear();
        }

        window.addEventListener('pointermove', track, { passive: true });
        window.addEventListener('pointerdown', track, { passive: true });
        window.addEventListener('scroll', schedulePaint, { passive: true });
        window.addEventListener('blur', clear);
        document.documentElement.addEventListener('pointerleave', clear);
        motion.addEventListener('change', syncMotion);

        return () => {
            window.removeEventListener('pointermove', track);
            window.removeEventListener('pointerdown', track);
            window.removeEventListener('scroll', schedulePaint);
            window.removeEventListener('blur', clear);
            document.documentElement.removeEventListener('pointerleave', clear);
            motion.removeEventListener('change', syncMotion);
            clear();
        };
    }, []);

    return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
