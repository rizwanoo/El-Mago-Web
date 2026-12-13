import {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapScrollAnimations(dependencyKey: string) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    const ctx = gsap.context(() => {
      const heroItems = gsap.utils.toArray<HTMLElement>('.gsap-hero-stagger');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          {y: 26, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const revealItems = gsap.utils.toArray<HTMLElement>('.gsap-reveal');
      revealItems.forEach((el) => {
        gsap.fromTo(
          el,
          {y: 28, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      const parallaxItems = gsap.utils.toArray<HTMLElement>('.gsap-parallax');
      parallaxItems.forEach((el) => {
        gsap.fromTo(
          el,
          {yPercent: -4},
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
    };
  }, [dependencyKey]);
}
