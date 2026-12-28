'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Bookmark, Film, Star } from 'lucide-react';
import { useRef } from 'react';
import {
  createMarketingScrollTimeline,
  withMarketingMotion,
} from './marketing-motion';

const pillars = [
  {
    icon: Film,
    eyebrow: '01 · Discover',
    title: 'Go beyond the obvious.',
    description:
      'Explore movies, TV shows, directors, actors, genres or stories that deserve your attention and place in your movie world.',
  },
  {
    icon: Bookmark,
    eyebrow: '02 · Collect',
    title: "Build something that's yours.",
    description:
      "Keep a personal shelf of movies and TV shows you've seen, want to watch or never want to forget.",
  },
  {
    icon: Star,
    eyebrow: '03 · Remember',
    title: 'Make your taste visible.',
    description:
      'Rate movies and TV shows, save favorites and turn years of watching into something you can actually see.',
  },
];

const PhilosophySection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      return withMarketingMotion(section, (root) => {
        const copy = root.querySelector<HTMLElement>('.philosophy-copy');
        const eyebrow = root.querySelector<HTMLElement>('.philosophy-eyebrow');
        const titleLines = root.querySelectorAll<HTMLElement>(
          '.philosophy-title-line'
        );
        const description = root.querySelector<HTMLElement>(
          '.philosophy-description'
        );
        const pillarsContainer = root.querySelector<HTMLElement>(
          '.philosophy-pillars'
        );
        const pillars =
          root.querySelectorAll<HTMLElement>('.philosophy-pillar');

        // Shared breakpoint detection.
        const isDesktop = () =>
          window.matchMedia('(min-width: 1024px)').matches;

        // 1. Editorial introduction.
        // This is a discrete entrance animation, not scroll-scrubbed.
        if (copy && eyebrow && description && titleLines.length > 0) {
          const lines = Array.from(titleLines);

          // Initial states.
          gsap.set(eyebrow, {
            autoAlpha: 0,
            y: 16,
          });

          gsap.set(lines, {
            autoAlpha: 0,
            yPercent: 110,
          });

          gsap.set(description, {
            autoAlpha: 0,
            y: 20,
          });

          // Play the entire sequence once the complete copy
          // has comfortably entered the viewport.
          const introTimeline = gsap.timeline({
            defaults: {
              ease: 'power3.out',
            },
            scrollTrigger: {
              trigger: copy,

              start: () => (isDesktop() ? 'bottom 88%' : 'bottom 90%'),

              toggleActions: 'play none none reverse',

              invalidateOnRefresh: true,
            },
          });

          // Eyebrow.
          introTimeline.to(eyebrow, {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
          });

          // Editorial title.
          introTimeline.to(
            lines,
            {
              autoAlpha: 1,
              yPercent: 0,
              duration: 0.75,
              stagger: 0.1,
            },
            '-=0.12'
          );

          // Supporting description.
          introTimeline.to(
            description,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
            },
            '-=0.18'
          );
        }

        // 2. Editorial pillar choreography.
        if (pillarsContainer && pillars.length > 0) {
          const pillarIcons = gsap.utils.toArray<HTMLElement>(
            '.philosophy-pillar-icon',
            root
          );

          const pillarEyebrows = gsap.utils.toArray<HTMLElement>(
            '.philosophy-pillar-eyebrow',
            root
          );

          const pillarTitles = gsap.utils.toArray<HTMLElement>(
            '.philosophy-pillar-title',
            root
          );

          const pillarDescriptions = gsap.utils.toArray<HTMLElement>(
            '.philosophy-pillar-description',
            root
          );

          // Initial states.
          gsap.set(pillarIcons, {
            autoAlpha: 0,
            y: 12,
            scale: 0.84,
            rotation: -8,
          });

          gsap.set(pillarEyebrows, {
            autoAlpha: 0,
            y: 10,
          });

          gsap.set(pillarTitles, {
            autoAlpha: 0,
            y: 18,
          });

          gsap.set(pillarDescriptions, {
            autoAlpha: 0,
            y: 14,
          });

          const pillarsTimeline = createMarketingScrollTimeline(
            pillarsContainer,
            {
              // Wait until the pillars are properly visible.
              start: () => (isDesktop() ? 'top 18%' : 'top 68%'),

              // Give the entire sequence enough scroll distance.
              end: () =>
                `+=${Math.round(
                  window.innerHeight * (isDesktop() ? 0.95 : 1.35)
                )}`,

              // Slightly smoother scroll synchronization.
              scrub: 0.85,
            }
          );

          pillars.forEach((_, index) => {
            const position = index * 0.42;

            const icon = pillarIcons[index];
            const eyebrow = pillarEyebrows[index];
            const title = pillarTitles[index];
            const description = pillarDescriptions[index];

            // Icon entrance.
            if (icon) {
              pillarsTimeline.to(
                icon,
                {
                  autoAlpha: 1,
                  y: 0,
                  scale: 1,
                  rotation: 0,
                  duration: 0.55,
                  ease: 'power3.out',
                },
                position
              );
            }

            // Editorial label.
            if (eyebrow) {
              pillarsTimeline.to(
                eyebrow,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.45,
                  ease: 'power3.out',
                },
                position + 0.1
              );
            }

            // Heading.
            if (title) {
              pillarsTimeline.to(
                title,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.55,
                  ease: 'power3.out',
                },
                position + 0.2
              );
            }

            // Supporting description.
            if (description) {
              pillarsTimeline.to(
                description,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.55,
                  ease: 'power3.out',
                },
                position + 0.3
              );
            }
          });
        }
      });
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="why"
      className="relative overflow-hidden border-y border-border/60 bg-surface/30"
    >
      <div className="container-content py-24 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="philosophy-copy relative">
            <div className="philosophy-heading">
              <p className="philosophy-eyebrow eyebrow">The MovieShelf idea</p>

              <h2 className="mt-5 max-w-lg font-heading text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="philosophy-title-line block">
                    Some stories
                  </span>
                </span>

                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="philosophy-title-line block">
                    entertain you.
                  </span>
                </span>

                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="philosophy-title-line block text-gradient-primary">
                    Others stay
                  </span>
                </span>

                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="philosophy-title-line block text-gradient-primary">
                    with you.
                  </span>
                </span>
              </h2>
            </div>

            <p className="philosophy-description mt-6 max-w-md text-sm leading-6 text-muted-foreground">
              MovieShelf gives the movies and TV shows that matter to you a
              place to live — not just in your watch history, but in a
              collection that reflects who you are.
            </p>
          </div>

          <div className="philosophy-pillars grid gap-8 sm:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <article key={pillar.eyebrow} className="philosophy-pillar">
                  <div className="philosophy-pillar-icon flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-primary-muted text-primary">
                    <Icon className="size-4" />
                  </div>

                  <p className="philosophy-pillar-eyebrow mt-6 text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
                    {pillar.eyebrow}
                  </p>

                  <h3 className="philosophy-pillar-title mt-3 font-heading text-lg font-semibold">
                    {pillar.title}
                  </h3>

                  <p className="philosophy-pillar-description mt-3 text-sm leading-6 text-muted-foreground">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
