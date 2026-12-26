import { useLayoutEffect } from 'react';

/**
 * Fades and lifts elements into view as they scroll onto the screen.
 * Pass a CSS selector (comma-separated is fine). Elements get the class
 * "reveal" straight away and "in" once they are visible (see App.css).
 */
const useReveal = (selector) => {
  useLayoutEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return undefined;

    const nodes = Array.from(document.querySelectorAll(selector));
    if (nodes.length === 0) return undefined;

    nodes.forEach((el) => {
      // Stagger neighbours a little so a row of cards ripples in
      const siblings = Array.from(el.parentElement.children).filter((c) => c.matches(selector));
      const position = Math.min(siblings.indexOf(el), 5);
      el.style.setProperty('--reveal-delay', `${position * 70}ms`);
      el.classList.add('reveal');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    nodes.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      nodes.forEach((el) => {
        el.classList.remove('reveal', 'in');
        el.style.removeProperty('--reveal-delay');
      });
    };
  }, [selector]);
};

export default useReveal;