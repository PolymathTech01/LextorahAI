import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { TanStackDevtools } from '@tanstack/react-devtools';

import './globals.css';
import { Suspense } from 'react';
import Loading from '@/loading';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Lextorah AI',
  description: 'Master any subject with\nLextorah AI Tutor',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`${inter.variable} antialiased font-sans`}>
        <Suspense fallback={<Loading />}>{children}</Suspense>
        <TanStackDevtools />
      </body>
    </html>
  );
}
