import MarketingCta from '@/components/marketing/marketing-cta';
import MarketingHero from '@/components/marketing/marketing-hero';
import PhilosophySection from '@/components/marketing/philosophy-section';
import YourShelfSection from '@/components/marketing/your-shelf-section';
import YourTasteSection from '@/components/marketing/your-taste-section';
import type { Metadata } from 'next';

const marketingTitle = 'Your taste deserves a shelf | MovieShelf';

const marketingDescription =
  'Discover movies and TV shows beyond the obvious. Build your personal shelf, rate what you watch, save favorites and explore your own taste.';

export const metadata: Metadata = {
  title: 'Your taste deserves a shelf',
  description: marketingDescription,

  alternates: {
    canonical: '/',
  },

  openGraph: {
    type: 'website',
    siteName: 'MovieShelf',
    title: marketingTitle,
    description: marketingDescription,
    images: [
      {
        url: '/images/marketing/hero-background.png',
        alt: 'MovieShelf — your personal shelf for movies and TV shows',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: marketingTitle,
    description: marketingDescription,
    images: ['/images/marketing/hero-background.png'],
  },
};

const MarketingPage = () => {
  return (
    <>
      <MarketingHero />
      <PhilosophySection />
      <YourShelfSection />
      <YourTasteSection />
      <MarketingCta />
    </>
  );
};

export default MarketingPage;
