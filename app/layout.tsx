import type {Metadata} from 'next';
import { Readex_Pro } from 'next/font/google';
import './globals.css';

const readexPro = Readex_Pro({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-readex-pro',
});

export const metadata: Metadata = {
  title: 'securify',
  description: 'protect your data',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={readexPro.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
