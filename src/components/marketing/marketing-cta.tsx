'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import { useMarketingAuth } from './marketing-auth-provider';
import { withMarketingMotion } from './marketing-motion';

const MarketingCta = () => {
  const authenticated = useMarketingAuth();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      return withMarketingMotion(section, (root) => {
        const content = root.querySelector<HTMLElement>(
          '.marketing-cta-content'
        );

        const glow = root.querySelector<HTMLElement>('.marketing-cta-glow');

        const eyebrow = root.querySelector<HTMLElement>(
          '.marketing-cta-eyebrow'
        );

        const titleLines = gsap.utils.toArray<HTMLElement>(
          '.marketing-cta-title-line',
          root
        );

        const description = root.querySelector<HTMLElement>(
          '.marketing-cta-description'
        );

        const button = root.querySelector<HTMLElement>('.marketing-cta-button');

        const footer = root.querySelector<HTMLElement>('.marketing-cta-footer');

        if (!content || !eyebrow || titleLines.length === 0 || !description) {
          return;
        }

        // Initial states.
        if (glow) {
          gsap.set(glow, {
            autoAlpha: 0,
            scale: 0.88,
          });
        }

        gsap.set(eyebrow, {
          opacity: 0,
          y: 14,
        });

        gsap.set(titleLines, {
          opacity: 0,
          yPercent: 110,
        });

        gsap.set(description, {
          opacity: 0,
          y: 18,
        });

        if (button) {
          gsap.set(button, {
            opacity: 0,
            y: 16,
            scale: 0.97,
          });
        }

        if (footer) {
          gsap.set(footer, {
            opacity: 0,
            y: 10,
          });
        }

        // Cinematic closing sequence.
        const timeline = gsap.timeline({
          paused: true,
          defaults: {
            ease: 'power3.out',
          },
        });

        // Ambient lighting.
        if (glow) {
          timeline.to(
            glow,
            {
              autoAlpha: 1,
              scale: 1,
              duration: 1.1,
            },
            0
          );
        }

        // Eyebrow.
        timeline.to(
          eyebrow,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
          },
          0.12
        );

        // Headline lines.
        timeline.to(
          titleLines,
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.78,
            stagger: 0.14,
          },
          0.3
        );

        // Supporting description.
        timeline.to(
          description,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          1.12
        );

        // Main CTA.
        if (button) {
          timeline.to(
            button,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
            },
            1.38
          );
        }

        // Final supporting line.
        if (footer) {
          timeline.to(
            footer,
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
            },
            1.7
          );
        }

        // Trigger the complete sequence when the content enters view.
        let isActive = false;

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.target !== content) return;

              const shouldBeActive =
                entry.isIntersecting && entry.intersectionRatio >= 0.15;

              if (shouldBeActive === isActive) return;

              isActive = shouldBeActive;

              if (shouldBeActive) {
                timeline.restart();
              } else {
                timeline.pause(0);
              }
            });
          },
          {
            threshold: [0, 0.15],
            rootMargin: '0px 0px -8% 0px',
          }
        );

        const revealOnFocus = () => {
          isActive = true;
          timeline.progress(1);
        };

        content.addEventListener('focusin', revealOnFocus);

        observer.observe(content);

        return () => {
          observer.disconnect();
          content.removeEventListener('focusin', revealOnFocus);
        };
      });
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      <div className="marketing-cta-glow pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(239,68,68,0.16)_0%,transparent_60%)]" />

      <div className="relative container-content py-24 lg:py-32">
        <div className="marketing-cta-content mx-auto max-w-3xl text-center">
          <p className="marketing-cta-eyebrow eyebrow">
            {authenticated ? 'Welcome back' : 'Start your collection'}
          </p>

          <h2 className="marketing-cta-title mt-5 font-heading text-4xl font-bold tracking-[-0.05em] sm:text-6xl">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="marketing-cta-title-line block">
                {authenticated ? 'Keep building' : 'Some stories deserve'}
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.08em]">
              <span className="marketing-cta-title-line block text-gradient-primary">
                {authenticated ? 'your shelf.' : 'a place to stay.'}
              </span>
            </span>
          </h2>

          <p className="marketing-cta-description mx-auto mt-6 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Discover the stories that matter, keep the ones you love, and build
            a collection that reflects your taste.
          </p>

          <Link
            href={authenticated ? '/discover' : '/register'}
            className="marketing-cta-button group mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_12px_40px_var(--primary-glow)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_16px_48px_var(--primary-glow)]"
          >
            {authenticated
              ? 'Discover something new'
              : 'Create your MovieShelf'}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <p className="marketing-cta-footer mt-5 text-xs text-muted-foreground">
            Built for people who love movies and TV shows.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MarketingCta;
