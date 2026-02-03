import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Space_Grotesk, Work_Sans } from 'next/font/google';

import AuthProvider from '@/components/AuthProvider/AuthProvider';
import Footer from '@/components/Footer/Footer';
import Header from '@/components/Header/Header';
import { getSession } from '@/lib/auth';

import './globals.scss';

const displayFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700']
});

const bodyFont = Work_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600']
});

export const metadata: Metadata = {
  title: 'ShopTZ',
  description: 'DummyJSON powered shop experience'
};

export default async function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  const session = await getSession();

  return (
    <html lang="ru" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <AuthProvider initialUser={session?.user ?? null}>
          <div className="app">
            <Header user={session?.user ?? null} />
            <main className="main">{children}</main>
            <Footer user={session?.user ?? null} />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
