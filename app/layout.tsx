import type { Metadata } from 'next';
import './globals.css';
import Storefront from './storefront';

export const metadata: Metadata = {
  title: 'Kinetic Care | Physiotherapy & Rehabilitation Essentials',
  description: 'Quality physiotherapy and rehabilitation equipment for professionals and patients. Explore our curated catalogue and order directly on WhatsApp.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Storefront>{children}</Storefront></body></html>;
}
