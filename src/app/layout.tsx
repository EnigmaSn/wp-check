import type { Metadata, Viewport } from 'next';
import { Inter, Geist } from 'next/font/google';
import { Providers } from '@/providers';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { generateSeoMetadata } from '@/lib/seo';
import './globals.css';
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = generateSeoMetadata(null, {
  title: 'WordPress + Next.js | Modern WordPress Theme',
  description:
    'A modern WordPress theme built with Next.js 15, React 19, Zustand, Tailwind CSS 4, and shadcn/ui. Featuring SSR, SSG, ISR, SEO optimization, and more.',
  openGraph: {
    type: 'website',
    siteName: 'WP Next.js',
  },
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}