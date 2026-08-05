'use client';
import { useEffect, useRef } from 'react';

/**
 * Applies IntersectionObserver-based scroll-reveal to all elements matching the
 * given selector within a container ref.  Elements should use the `.reveal` CSS
 * class defined in globals.css; once they enter the viewport the `.visible`
 * class is added to trigger the transition.
 *
 * Supports staggered children via `data-reveal-delay` attributes.
 */
export function useScrollReveal(
    selector = '.reveal',
    options: IntersectionObserverInit = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const elements = container.querySelectorAll(selector);
        if (elements.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const el = entry.target as HTMLElement;
                    const delay = el.dataset.revealDelay;
                    if (delay) {
                        el.style.transitionDelay = `${delay}ms`;
                    }
                    el.classList.add('visible');
                    observer.unobserve(el);
                }
            });
        }, options);

        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [selector, options]);

    return containerRef;
}
