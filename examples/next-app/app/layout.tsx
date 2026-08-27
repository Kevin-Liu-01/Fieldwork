import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import { FieldworkOverlay } from '@kevinliu/fieldwork/next';
import 'lenis/dist/lenis.css';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope'
});

export const metadata: Metadata = {
  title: 'Fieldwork — Design in the real DOM',
  description: 'A browser-native visual studio that turns design decisions into inspectable, reversible agent work.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  openGraph: {
    title: 'Fieldwork — Design in the real DOM',
    description: 'Inspect, direct, build, verify, and preserve design decisions without leaving the running product.',
    type: 'website'
  }
};

export const viewport: Viewport = {
  themeColor: '#f0ede5',
  colorScheme: 'light'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={manrope.variable}>
        {children}
        <FieldworkOverlay
          enabled={process.env.NEXT_PUBLIC_FIELDWORK_OVERLAY === '1'}
          initialOpen={false}
          showHandle={false}
        />
      </body>
    </html>
  );
}
