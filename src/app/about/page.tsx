import type { Metadata } from 'next';
import AboutPageContent from '@/components/sections/AboutPageContent';

export const metadata: Metadata = {
  title: 'About SKD Group',
  description:
    'The history, story (2011–2026), values and business verticals of SKD Group — property advisory, infrastructure consultancy and plotted township development since 2011.',
  alternates: { canonical: 'https://www.skdindia.com/about/' },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
