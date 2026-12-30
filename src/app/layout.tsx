import { Toaster } from '@/components/ui/sonner';
import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-sans-movieshelf',
  subsets: ['latin'],
  display: 'swap',
});

const manrope = Manrope({
  variable: '--font-heading-movieshelf',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'MovieShelf',
    template: '%s | MovieShelf',
  },
  description:
    'Discover movies and TV shows, build your personal shelf, rate what you watch, and develop your own taste.',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  ),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} `}>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
