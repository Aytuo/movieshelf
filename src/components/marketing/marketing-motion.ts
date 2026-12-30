import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type MarketingMotionSetup = (root: HTMLElement) => void | (() => void);

type MarketingScrollPosition = string | (() => string);

type MarketingScrollTimelineOptions = {
  start: MarketingScrollPosition;
  end: MarketingScrollPosition;
  scrub?: boolean | number;
};

export const createMarketingScrollTimeline = (
  trigger: HTMLElement,
  { start, end, scrub = true }: MarketingScrollTimelineOptions
) => {
  return gsap.timeline({
    defaults: {
      ease: 'none',
    },
    scrollTrigger: {
      trigger,
      start,
      end,
      scrub,
      invalidateOnRefresh: true,
    },
  });
};

export const withMarketingMotion = (
  root: HTMLElement,
  setup: MarketingMotionSetup
) => {
  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => setup(root));

  return () => media.revert();
};
