import type { Metadata } from 'next';
import './globals.css';
import SmoothScroll from '../components/SmoothScroll';

export const metadata: Metadata = {
  title: 'PRAISE ADESINA — Full-Stack Builder & CS Undergrad',
  description:
    'High-contrast editorial neo-brutalist portfolio of Praise Adesina. Software engineer, fintech architect (Interledger ILP), and product builder based in Lagos, Nigeria.',
  keywords: [
    'Praise Adesina',
    'Software Engineer',
    'Full-Stack Developer',
    'Interledger',
    'Fintech',
    'Next.js',
    'Neo-Brutalist Portfolio',
    'Covenant University',
  ],
  authors: [{ name: 'Praise Adesina' }],
  creator: 'Praise Adesina',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://praiseadesina.vercel.app',
    title: 'PRAISE ADESINA — Full-Stack Builder & CS Undergrad',
    description:
      'High-contrast editorial neo-brutalist portfolio of Praise Adesina. Full-Stack Engineer, Interledger ILP Architect, and Covenant CS builder.',
    siteName: 'Praise Adesina Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PRAISE ADESINA — Full-Stack Builder',
    description: 'High-contrast editorial neo-brutalist developer portfolio.',
    creator: '@praiseadesina',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="drafting-grid antialiased selection:bg-[#E3242B] selection:text-white">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
