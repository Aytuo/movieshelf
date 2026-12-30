'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CinematicCountdown } from './cinematic-countdown';
import { useMarketingAuth } from './marketing-auth-provider';
import MarketingBackground from './marketing-background';

gsap.registerPlugin(ScrollTrigger);

const MARKETING_POSTER_POSITIONS = [
  { x: '30%', y: '26%', z: 70, rotateX: 7, rotateY: -14, scale: 0.98 },
  { x: '78%', y: '25%', z: -35, rotateX: -6, rotateY: 12, scale: 0.92 },
  { x: '48%', y: '52%', z: 55, rotateX: 4, rotateY: -8, scale: 1.02 },
  { x: '85%', y: '56%', z: -55, rotateX: 9, rotateY: 15, scale: 0.93 },
  { x: '31%', y: '78%', z: 55, rotateX: -8, rotateY: -12, scale: 0.96 },
  { x: '73%', y: '77%', z: 20, rotateX: 5, rotateY: 9, scale: 0.96 },
];

const MARKETING_POSTER_SCROLL_MOTION = [
  {
    x: -42,
    y: -52,
    rotation: -3,
    rotationX: -3,
    rotationY: 5,
    scale: 1.09,
  },
  {
    x: 48,
    y: -34,
    rotation: 2,
    rotationX: 3,
    rotationY: -5,
    scale: 0.96,
  },
  {
    x: -38,
    y: 42,
    rotation: -2,
    rotationX: -4,
    rotationY: 4,
    scale: 1.07,
  },
  {
    x: 42,
    y: 36,
    rotation: 3,
    rotationX: 3,
    rotationY: -4,
    scale: 0.95,
  },
  {
    x: -34,
    y: -38,
    rotation: -3,
    rotationX: -3,
    rotationY: 5,
    scale: 1.08,
  },
  {
    x: 36,
    y: -30,
    rotation: 2,
    rotationX: 3,
    rotationY: -5,
    scale: 0.96,
  },
];

const MARKETING_POSTER_LIGHTING = [
  {
    edge: 'linear-gradient(145deg, rgba(196,181,253,0.68), rgba(129,140,248,0.16) 48%, rgba(244,114,182,0.52))',
    reflection:
      'linear-gradient(125deg, rgba(196,181,253,0.16), transparent 42%, transparent 70%, rgba(244,114,182,0.13))',
    glow: '0 28px 70px rgba(0,0,0,0.56), 0 0 20px rgba(167,139,250,0.16), 8px 12px 28px rgba(244,114,182,0.08)',
  },
  {
    edge: 'linear-gradient(135deg, rgba(255,145,145,0.62), rgba(160,65,85,0.16) 48%, rgba(239,68,68,0.62))',
    reflection:
      'linear-gradient(110deg, rgba(255,110,110,0.15), transparent 42%, transparent 68%, rgba(220,38,38,0.16))',
    glow: '0 28px 70px rgba(0,0,0,0.56), 0 0 18px rgba(220,38,38,0.14), 8px 10px 26px rgba(244,63,94,0.09)',
  },
  {
    edge: 'linear-gradient(145deg, rgba(129,140,248,0.68), rgba(99,102,241,0.16) 48%, rgba(192,132,252,0.52))',
    reflection:
      'linear-gradient(135deg, rgba(129,140,248,0.16), transparent 45%, transparent 70%, rgba(168,85,247,0.14))',
    glow: '0 28px 70px rgba(0,0,0,0.56), 0 0 20px rgba(99,102,241,0.16), 8px 12px 28px rgba(168,85,247,0.09)',
  },
  {
    edge: 'linear-gradient(145deg, rgba(255,190,120,0.64), rgba(249,115,22,0.16) 45%, rgba(251,146,60,0.68))',
    reflection:
      'linear-gradient(125deg, rgba(255,190,120,0.09), transparent 40%, transparent 65%, rgba(249,115,22,0.19))',
    glow: '0 28px 70px rgba(0,0,0,0.56), 0 0 18px rgba(249,115,22,0.14), 8px 12px 30px rgba(251,146,60,0.11)',
  },
  {
    edge: 'linear-gradient(135deg, rgba(255,190,120,0.62), rgba(239,100,60,0.16) 46%, rgba(251,146,60,0.66))',
    reflection:
      'linear-gradient(115deg, rgba(255,180,100,0.10), transparent 42%, transparent 66%, rgba(249,115,22,0.20))',
    glow: '0 28px 70px rgba(0,0,0,0.56), 0 0 17px rgba(249,115,22,0.13), 8px 12px 28px rgba(239,100,60,0.11)',
  },
  {
    edge: 'linear-gradient(145deg, rgba(167,139,250,0.65), rgba(129,140,248,0.16) 48%, rgba(236,120,190,0.52))',
    reflection:
      'linear-gradient(125deg, rgba(129,140,248,0.15), transparent 42%, transparent 68%, rgba(216,150,255,0.15))',
    glow: '0 28px 70px rgba(0,0,0,0.56), 0 0 18px rgba(129,140,248,0.15), 8px 12px 28px rgba(192,132,252,0.10)',
  },
];

const MARKETING_POSTERS = [
  {
    title: 'Interstellar',
    year: '2014',
    rating: '8.7',
    image: 'https://image.tmdb.org/t/p/w780/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  },
  {
    title: 'The Dark Knight',
    year: '2008',
    rating: '9.0',
    image: 'https://image.tmdb.org/t/p/w780/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
  },
  {
    title: 'Inception',
    year: '2010',
    rating: '8.8',
    image: 'https://image.tmdb.org/t/p/w780/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
  },
  {
    title: 'Dune: Part Two',
    year: '2024',
    rating: '8.6',
    image: 'https://image.tmdb.org/t/p/w780/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
  },
  {
    title: 'The Godfather',
    year: '1972',
    rating: '9.2',
    image: 'https://image.tmdb.org/t/p/w780/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
  },
  {
    title: 'Fight Club',
    year: '1999',
    rating: '8.8',
    image: 'https://image.tmdb.org/t/p/w780/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
  },
];

const MarketingHero = () => {
  const authenticated = useMarketingAuth();
  const container = useRef<HTMLDivElement>(null);

  const introTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const [isIntroPlaying, setIsIntroPlaying] = useState(false);

  const introScrollLock = useRef<{
    htmlOverflow: string;
    bodyOverflow: string;
  } | null>(null);

  useEffect(() => {
    return () => {
      const previous = introScrollLock.current;

      if (!previous) return;

      document.documentElement.style.overflow = previous.htmlOverflow;

      document.body.style.overflow = previous.bodyOverflow;

      introScrollLock.current = null;
    };
  }, []);

  useGSAP(
    (_, contextSafe) => {
      const root = container.current;

      if (!root) return;

      const html = document.documentElement;
      const body = document.body;

      introScrollLock.current = {
        htmlOverflow: html.style.overflow,
        bodyOverflow: body.style.overflow,
      };

      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';

      const unlockIntroScroll = () => {
        const previous = introScrollLock.current;

        if (!previous) return;

        html.style.overflow = previous.htmlOverflow;
        body.style.overflow = previous.bodyOverflow;

        introScrollLock.current = null;
      };

      // All selectors are scoped to this Hero instance.
      const select = (selector: string) =>
        root.querySelector<HTMLElement>(selector);

      const posters = gsap.utils.toArray<HTMLElement>(
        '.marketing-poster',
        root
      );

      const title = gsap.utils.toArray<HTMLElement>(
        '.marketing-title-line',
        root
      );

      const eyebrow = select('.marketing-eyebrow');
      const description = select('.marketing-description');
      const actions = select('.marketing-actions');
      const wall = select('.poster-wall');
      const copy = select('.marketing-copy');

      const countdown = select('.cinematic-countdown');
      const countdownDial = select('.cinematic-countdown-dial');
      const countdownRing = select('.cinematic-countdown-ring');
      const countdownFlash = select('.cinematic-countdown-flash');
      const countdownSeam = select('.cinematic-countdown-seam');
      const curtainTop = select('.cinematic-curtain-top');
      const curtainBottom = select('.cinematic-curtain-bottom');

      // Respect reduced motion.
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (countdown) {
          gsap.set(countdown, { autoAlpha: 0 });
        }

        unlockIntroScroll();
        setIsIntroPlaying(false);

        return;
      }

      // Keep hidden hero content out of keyboard navigation during intro.
      if (copy) {
        copy.inert = true;
      }

      setIsIntroPlaying(true);

      setIsIntroPlaying(true);

      const countdownNumbers =
        countdown?.querySelectorAll<HTMLElement>(
          '.cinematic-countdown-number'
        ) ?? [];

      const intro = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      });

      introTimelineRef.current = intro;

      // 1. Short cinematic pause.
      intro.to({}, { duration: 0.15 });

      // 2. Countdown: 3, 2, 1.
      countdownNumbers.forEach((number, index) => {
        const position = 0.15 + index * 0.6;

        intro
          .fromTo(
            number,
            {
              autoAlpha: 0,
              scale: 0.82,
              filter: 'blur(8px)',
            },
            {
              autoAlpha: 1,
              scale: 1,
              filter: 'blur(0px)',
              duration: 0.18,
              ease: 'power3.out',
            },
            position
          )
          .to(
            number,
            {
              autoAlpha: 0,
              scale: 1.1,
              filter: 'blur(4px)',
              duration: 0.14,
              ease: 'power2.in',
            },
            position + 0.42
          );

        // Subtle projector flash.
        intro
          .to(
            countdownFlash,
            {
              opacity: 0.07,
              duration: 0.04,
              ease: 'none',
            },
            position
          )
          .to(
            countdownFlash,
            {
              opacity: 0,
              duration: 0.08,
              ease: 'none',
            },
            position + 0.04
          );
      });

      // 3. Rotating film leader.
      intro
        .to(
          countdownRing,
          {
            rotation: 360,
            duration: 1.95,
            ease: 'none',
            transformOrigin: '50% 50%',
          },
          0.15
        )
        .to(
          countdownDial,
          {
            autoAlpha: 0,
            scale: 1.08,
            duration: 0.2,
            ease: 'power2.in',
          },
          '+=0.04'
        )
        .to(
          countdownSeam,
          {
            autoAlpha: 0,
            duration: 0.25,
            ease: 'power1.out',
          },
          'curtainOpen'
        )
        .to(
          curtainTop,
          {
            yPercent: -105,
            duration: 0.95,
            ease: 'power4.inOut',
          },
          'curtainOpen'
        )
        .to(
          curtainBottom,
          {
            yPercent: 105,
            duration: 0.95,
            ease: 'power4.inOut',
          },
          '<'
        )
        .to(
          countdown,
          {
            autoAlpha: 0,
            duration: 0.2,
            ease: 'power1.out',
          },
          'curtainOpen+=0.7'
        )

        // 4. Hero content reveal.
        .from(eyebrow, {
          opacity: 0,
          y: 16,
          duration: 0.5,
        })
        .from(
          title,
          {
            opacity: 0,
            y: 36,
            rotateX: -8,
            transformPerspective: 900,
            stagger: 0.09,
            duration: 0.68,
          },
          '-=0.25'
        )
        .from(
          description,
          {
            opacity: 0,
            y: 20,
            duration: 0.55,
          },
          '-=0.28'
        )
        .from(
          actions,
          {
            opacity: 0,
            y: 16,
            duration: 0.48,
          },
          '-=0.3'
        )
        .from(
          posters,
          {
            opacity: 0,
            y: 58,
            scale: 0.92,
            rotation: (index) =>
              Number(posters[index]?.dataset.initialRotation ?? 0) * 1.35,
            stagger: 0.09,
            duration: 0.75,
          },
          '-=0.25'
        );

      const scrollMedia = gsap.matchMedia();

      // 5. Create the desktop scroll scene after the intro.
      intro.eventCallback(
        'onComplete',
        contextSafe!(() => {
          setIsIntroPlaying(false);
          introTimelineRef.current = null;

          if (copy) {
            copy.inert = false;
          }

          unlockIntroScroll();

          if (!wall || !copy) return;

          // 5. Cursor-driven poster parallax.
          // Only enabled on desktop devices with a fine pointer.
          scrollMedia.add(
            '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
            () => {
              const posterLayers = gsap.utils.toArray<HTMLElement>(
                '.marketing-poster-position',
                root
              );

              // Each poster gets a different movement intensity,
              // depending on its initial Z position.
              const parallaxLayers = posterLayers.map((poster, index) => {
                const position = MARKETING_POSTER_POSITIONS[index];

                const depth = position?.z ?? 0;

                const intensity = Math.min(
                  1.15,
                  Math.max(0.55, 0.8 + depth / 250)
                );

                const reflection = poster.querySelector<HTMLElement>(
                  '.marketing-poster-specular'
                );

                const setReflectionOpacity = reflection
                  ? gsap.quickTo(reflection, 'opacity', {
                      duration: 0.45,
                      ease: 'power2.out',
                    })
                  : null;

                return {
                  poster,
                  intensity,

                  baseRotationX: position?.rotateX ?? 0,
                  baseRotationY: position?.rotateY ?? 0,

                  reflection,
                  setReflectionOpacity,

                  x: gsap.quickTo(poster, 'x', {
                    duration: 0.85,
                    ease: 'power3.out',
                  }),

                  y: gsap.quickTo(poster, 'y', {
                    duration: 0.85,
                    ease: 'power3.out',
                  }),

                  rotationX: gsap.quickTo(poster, 'rotationX', {
                    duration: 0.85,
                    ease: 'power3.out',
                  }),

                  rotationY: gsap.quickTo(poster, 'rotationY', {
                    duration: 0.85,
                    ease: 'power3.out',
                  }),
                };
              });

              let isPointerOverWall = false;

              const resetParallax = () => {
                if (!isPointerOverWall) return;

                isPointerOverWall = false;

                parallaxLayers.forEach((layer) => {
                  layer.x(0);
                  layer.y(0);

                  layer.rotationX(layer.baseRotationX);
                  layer.rotationY(layer.baseRotationY);

                  // Fade out dynamic reflections.
                  layer.setReflectionOpacity?.(0);

                  layer.reflection?.style.setProperty('--light-x', '50%');
                  layer.reflection?.style.setProperty('--light-y', '50%');
                });
              };

              const handlePointerMove = (event: PointerEvent) => {
                if (event.pointerType !== 'mouse') return;

                const bounds = wall.getBoundingClientRect();

                if (!bounds.width || !bounds.height) return;

                const isInsideWall =
                  event.clientX >= bounds.left &&
                  event.clientX <= bounds.right &&
                  event.clientY >= bounds.top &&
                  event.clientY <= bounds.bottom;

                if (!isInsideWall) {
                  resetParallax();
                  return;
                }

                isPointerOverWall = true;

                const pointerX =
                  ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;

                const pointerY =
                  ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

                // Phase 1: read all poster measurements before changing styles.
                const posterMetrics = parallaxLayers.map((layer) => {
                  const posterBounds = layer.poster.getBoundingClientRect();

                  if (
                    !layer.reflection ||
                    !posterBounds.width ||
                    !posterBounds.height
                  ) {
                    return {
                      layer,
                      lightX: 50,
                      lightY: 50,
                      strength: 0,
                    };
                  }

                  const lightX = gsap.utils.clamp(
                    0,
                    100,
                    ((event.clientX - posterBounds.left) / posterBounds.width) *
                      100
                  );

                  const lightY = gsap.utils.clamp(
                    0,
                    100,
                    ((event.clientY - posterBounds.top) / posterBounds.height) *
                      100
                  );

                  const centerX = posterBounds.left + posterBounds.width / 2;
                  const centerY = posterBounds.top + posterBounds.height / 2;

                  const distance = Math.hypot(
                    (event.clientX - centerX) / (posterBounds.width * 0.9),
                    (event.clientY - centerY) / (posterBounds.height * 0.9)
                  );

                  const strength = gsap.utils.clamp(
                    0,
                    0.48,
                    (1.55 - distance) * 0.3
                  );

                  return {
                    layer,
                    lightX,
                    lightY,
                    strength,
                  };
                });

                // Phase 2: update transforms and reflections.
                posterMetrics.forEach(({ layer, lightX, lightY, strength }) => {
                  const { intensity } = layer;

                  layer.x(pointerX * 10 * intensity);
                  layer.y(pointerY * 7 * intensity);

                  layer.rotationX(
                    layer.baseRotationX - pointerY * 1.2 * intensity
                  );

                  layer.rotationY(
                    layer.baseRotationY + pointerX * 1.6 * intensity
                  );

                  if (!layer.reflection) return;

                  layer.reflection.style.setProperty('--light-x', `${lightX}%`);

                  layer.reflection.style.setProperty('--light-y', `${lightY}%`);

                  layer.setReflectionOpacity?.(strength);
                });
              };

              root.addEventListener('pointermove', handlePointerMove, {
                passive: true,
              });

              root.addEventListener('pointerleave', resetParallax);

              // Remove listeners when the media query stops matching.
              return () => {
                root.removeEventListener('pointermove', handlePointerMove);
                root.removeEventListener('pointerleave', resetParallax);

                resetParallax();
              };
            }
          );

          scrollMedia.add('(min-width: 1024px)', () => {
            const scrollTimeline = gsap.timeline({
              scrollTrigger: {
                trigger: root,
                start: 'top top',
                end: '+=650',
                scrub: 0.9,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            scrollTimeline
              .to(copy, {
                yPercent: -24,
                opacity: 0,
                scale: 0.96,
                duration: 1,
                ease: 'none',
              })
              .to(
                wall,
                {
                  scale: 1.05,
                  yPercent: -4,
                  duration: 1,
                  ease: 'none',
                },
                '<'
              )
              .to(
                posters,
                {
                  x: (index) => MARKETING_POSTER_SCROLL_MOTION[index].x,
                  y: (index) => MARKETING_POSTER_SCROLL_MOTION[index].y,
                  rotation: (index) =>
                    MARKETING_POSTER_SCROLL_MOTION[index].rotation,
                  rotationX: (index) =>
                    MARKETING_POSTER_SCROLL_MOTION[index].rotationX,
                  rotationY: (index) =>
                    MARKETING_POSTER_SCROLL_MOTION[index].rotationY,
                  scale: (index) => MARKETING_POSTER_SCROLL_MOTION[index].scale,
                  duration: 1,
                  stagger: 0.07,
                  ease: 'none',
                },
                '<'
              );
          });
        })
      );

      return () => {
        scrollMedia.revert();

        if (copy) {
          copy.inert = false;
        }

        introTimelineRef.current = null;

        unlockIntroScroll();
      };
    },
    {
      scope: container,
    }
  );

  return (
    <>
      <section
        ref={container}
        className="relative min-h-screen overflow-hidden bg-background"
      >
        <CinematicCountdown />

        {isIntroPlaying && (
          <button
            type="button"
            onClick={() => introTimelineRef.current?.progress(1)}
            aria-label="Skip cinematic introduction"
            className="fixed right-6 bottom-6 z-[10001] inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-black/70 px-4 text-xs font-semibold text-white/85 backdrop-blur-xl transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Skip intro
            <ArrowRight className="size-3.5" />
          </button>
        )}

        <MarketingBackground />

        <div className="relative container-content flex min-h-screen items-center">
          <div className="marketing-copy relative z-30 w-full max-w-3xl py-24 lg:w-[48%] lg:max-w-[34rem]">
            <p className="marketing-eyebrow mb-7 text-xs font-semibold tracking-[0.24em] text-primary uppercase">
              Movies &amp; TV, curated by you
            </p>

            <h1 className="max-w-4xl font-heading text-6xl leading-[0.92] font-bold tracking-[-0.065em] sm:text-7xl lg:text-7xl xl:text-8xl">
              <span className="marketing-title-line block">Your taste</span>

              <span className="marketing-title-line block">
                <span className="text-gradient-primary">deserves</span> a shelf.
              </span>
            </h1>

            <p className="marketing-description mt-8 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Discover movies and TV shows beyond the obvious. Keep the ones
              that matter. Rate what you&apos;ve seen and build a collection
              that feels unmistakably yours.
            </p>

            <div className="marketing-actions mt-9 flex flex-wrap gap-3">
              <Link
                href={authenticated ? '/shelf' : '/register'}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_var(--primary-glow)] transition-all duration-200 hover:bg-primary-hover"
              >
                {authenticated ? 'View your shelf' : 'Build your shelf'}
                <ArrowRight className="size-4" />
              </Link>

              <Link
                href="#why"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface/80 px-5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:bg-surface-hover"
              >
                Discover the idea
              </Link>
            </div>
          </div>

          <div
            className="poster-wall pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] lg:block"
            style={{
              perspective: '1200px',
              transformStyle: 'preserve-3d',
            }}
          >
            {MARKETING_POSTERS.map((poster, index) => {
              const rotations = [-9, 4, -5, 8, -12, 7];
              const position = MARKETING_POSTER_POSITIONS[index];
              const lighting = MARKETING_POSTER_LIGHTING[index];
              const isGodfather = poster.title === 'The Godfather';

              return (
                <div
                  key={poster.title}
                  className={`marketing-poster-position absolute ${
                    isGodfather
                      ? 'w-[132px] sm:w-[152px] xl:w-[170px]'
                      : 'w-[140px] sm:w-[160px] xl:w-[180px]'
                  }`}
                  style={{
                    top: position.y,
                    left: position.x,
                    transform: `
                      translate(-50%, -50%)
                      translateZ(${position.z}px)
                      rotateX(${position.rotateX}deg)
                      rotateY(${position.rotateY}deg)
                      rotateZ(${rotations[index]}deg)
                      scale(${position.scale})
                    `,
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                  }}
                >
                  <div
                    data-initial-rotation={rotations[index]}
                    className="marketing-poster relative isolate w-full rounded-xl p-px"
                    style={{
                      background: lighting.edge,
                      boxShadow: lighting.glow,
                    }}
                  >
                    <div className="relative overflow-hidden rounded-[calc(var(--radius-xl)-1px)] bg-[#090b16]">
                      <div className="relative aspect-[2/3]">
                        <Image
                          src={poster.image}
                          alt=""
                          fill
                          sizes="215px"
                          className="object-cover"
                        />

                        {/* Static cinematic reflection */}
                        <div
                          className="pointer-events-none absolute inset-0 mix-blend-screen"
                          style={{ background: lighting.reflection }}
                        />

                        {/* Dynamic specular highlight */}
                        <div
                          className="marketing-poster-specular pointer-events-none absolute inset-0 z-20 opacity-0 mix-blend-screen"
                          aria-hidden="true"
                          style={{
                            background: `
                              radial-gradient(
                                circle at var(--light-x, 50%) var(--light-y, 50%),
                                rgba(255, 255, 255, 0.32) 0%,
                                rgba(255, 255, 255, 0.12) 18%,
                                transparent 48%
                              ),
                              linear-gradient(
                                115deg,
                                transparent 25%,
                                rgba(255, 255, 255, 0.10) 48%,
                                transparent 72%
                              )
                            `,
                          }}
                        />

                        {/* Original poster shading */}
                        <div className="absolute inset-0 z-10 bg-linear-to-t from-black/80 via-transparent to-white/5" />

                        {/* Poster metadata */}
                        <div className="absolute inset-x-0 bottom-0 z-30 p-4">
                          <p className="text-xs font-semibold text-white">
                            {poster.title}
                          </p>

                          <p className="mt-1 text-[11px] text-white/55">
                            {poster.year}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-3 text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase md:flex">
          Scroll to explore
          <ArrowDown className="size-3 animate-bounce" />
        </div>
      </section>
    </>
  );
};

export default MarketingHero;
