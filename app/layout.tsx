import type { Metadata } from 'next';
import { siteUrl } from './identity';
import './style.css';

const title = 'Abelity | Custom websites for small businesses';
const description = 'I’m Abel. I design and build custom websites that help small businesses get found, show their work and make it easier for customers to get in touch.';

export const metadata: Metadata = {
  title, description,
  icons: { icon: '/icon.png', apple: '/apple.png' },
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: '/' } } : {}),
  openGraph: {
    type: 'website', siteName: 'Abelity', title, description,
    ...(siteUrl ? { url: siteUrl, images: [{ url: '/social-preview.png', alt: 'Abelity. Good at your job? Let’s put that online.' }] } : {}),
  },
  twitter: { card: 'summary_large_image', title, description,
    ...(siteUrl ? { images: ['/social-preview.png'] } : {}) },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
