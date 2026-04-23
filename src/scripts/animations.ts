import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Check for reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('astro:page-load', () => {
  if (prefersReducedMotion) {
    // Make everything visible immediately
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    return;
  }

  const ctx = gsap.context(() => {

    // === 1. Generic Scroll Reveals ===
    // Batch all .reveal elements for performance
    ScrollTrigger.batch('.reveal', {
      onEnter: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'will-change'
        });
      },
      start: 'top 85%',
      once: true
    });

    // Reveal from left
    ScrollTrigger.batch('.reveal-left', {
      onEnter: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          clearProps: 'will-change'
        });
      },
      start: 'top 85%',
      once: true
    });

    // Reveal from right
    ScrollTrigger.batch('.reveal-right', {
      onEnter: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          clearProps: 'will-change'
        });
      },
      start: 'top 85%',
      once: true
    });

    // Scale reveals
    ScrollTrigger.batch('.reveal-scale', {
      onEnter: (elements) => {
        gsap.to(elements, {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          clearProps: 'will-change'
        });
      },
      start: 'top 85%',
      once: true
    });

    // === 2. Hero Floating Cards ===
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, i) => {
      gsap.to(card, {
        y: `${-8 - (i * 4)}`,
        rotation: i % 2 === 0 ? 1.5 : -1.5,
        duration: 3 + (i * 0.5),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.3
      });
    });

    // === 3. Hero Glow Orbs ===
    const glowOrbs = document.querySelectorAll('.glow-orb');
    glowOrbs.forEach((orb, i) => {
      gsap.to(orb, {
        x: i % 2 === 0 ? 20 : -20,
        y: i % 2 === 0 ? -15 : 15,
        duration: 6 + (i * 2),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    // === 4. Feature Card Hover Enhancement ===
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          y: -6,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          y: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    });

    // === 5. Smooth Scroll for Anchor Links ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector((anchor as HTMLAnchorElement).getAttribute('href') || '');
        if (target) {
          const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
          const targetPosition = (target as HTMLElement).offsetTop - navHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });

  });

  // Cleanup on page transitions
  document.addEventListener('astro:before-swap', () => {
    ctx.revert();
  }, { once: true });
});
