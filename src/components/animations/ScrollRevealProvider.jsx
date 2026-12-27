'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollRevealProvider({ children }) {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    const setupAnimations = (isMobile) => {
      const headingY = isMobile ? 20 : 35;
      const textY = isMobile ? 12 : 18;
      const cardY = isMobile ? 24 : 45;
      const cardStagger = isMobile ? 0.08 : 0.14;
      const duration = isMobile ? 0.6 : 0.8;

      const sections = gsap.utils.toArray('section, footer');

      sections.forEach((section) => {
        const labels = section.querySelectorAll('[data-reveal="label"]');
        const headings = section.querySelectorAll('[data-reveal="heading"]');
        const texts = section.querySelectorAll('[data-reveal="text"]');
        const cards = section.querySelectorAll('[data-reveal="card"]');
        const buttons = section.querySelectorAll('[data-reveal="button"]');

        if (labels.length) {
          gsap.from(labels, {
            opacity: 0,
            y: textY,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              toggleActions: 'play none none reset',
            },
          });
        }

        if (headings.length) {
          gsap.from(headings, {
            opacity: 0,
            y: headingY,
            duration,
            delay: 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions: 'play none none reset',
            },
          });
        }

        if (texts.length) {
          gsap.from(texts, {
            opacity: 0,
            y: textY,
            duration: 0.7,
            delay: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              toggleActions: 'play none none reset',
            },
          });
        }

        if (cards.length) {
          gsap.from(cards, {
            opacity: 0,
            y: cardY,
            scale: 0.97,
            duration,
            stagger: cardStagger,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cards[0],
              start: 'top 88%',
              toggleActions: 'play none none reset',
            },
          });
        }

        if (buttons.length) {
          gsap.from(buttons, {
            opacity: 0,
            y: textY,
            duration: 0.6,
            delay: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions: 'play none none reset',
            },
          });
        }
      });
    };

    mm.add('(max-width: 767px)', () => setupAnimations(true));
    mm.add('(min-width: 768px)', () => setupAnimations(false));

    return () => {
      mm.revert();
    };
  }, []);

  return <>{children}</>;
}
