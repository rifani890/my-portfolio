import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { Navbar } from '@/components/Navbar';
import { MobileNav } from '@/components/MobileNav';
import { ScrollProgress } from '@/components/ScrollProgress';
import { CustomCursor } from '@/components/CustomCursor';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rifani — Frontend Engineer & Fullstack Developer',
  description:
    'Portfolio profesional Rifani — Frontend Engineer dengan keahlian React, Next.js, TypeScript, dan pengalaman membangun produk digital yang indah dan fungsional.',
  keywords: ['Frontend Developer', 'React', 'Next.js', 'TypeScript', 'Portfolio', 'Web Developer'],
  authors: [{ name: 'Rifani' }],
  openGraph: {
    title: 'Rifani — Frontend Engineer',
    description: 'Portfolio profesional Rifani — Frontend Engineer & Fullstack Developer',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning className={spaceGrotesk.variable}>
      <body className="font-sans antialiased bg-cream dark:bg-ink text-black dark:text-white">
        <Providers>
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main className="pb-28 md:pb-0">{children}</main>
          <MobileNav />
          <footer className="border-t-3 border-black dark:border-white px-4 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-2">
            <p className="font-bold text-sm text-black/50 dark:text-white/50">
              © 2024 Rifani. Built with Next.js & ☕
            </p>
            <p className="font-black text-sm">
              Made with{' '}
              <span className="text-accent-yellow">♥</span>{' '}
              &{' '}
              <span className="text-accent-red">passion</span>
            </p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
