import type {Metadata} from 'next';
import {Nunito, Pacifico} from 'next/font/google';
import './globals.css';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-nunito',
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pacifico',
});

export const metadata: Metadata = {
  title: 'Irmãos do Brownie — Dois irmãos, um sabor inesquecível!',
  description:
    'Dois irmãos, um sabor inesquecível! Brownies artesanais feitos com carinho.',
  openGraph: {
    title: 'Irmãos do Brownie — Dois irmãos, um sabor inesquecível!',
    description:
      'Dois irmãos, um sabor inesquecível! Brownies artesanais feitos com carinho.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Irmãos do Brownie — Dois irmãos, um sabor inesquecível!',
    description:
      'Dois irmãos, um sabor inesquecível! Brownies artesanais feitos com carinho.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} ${pacifico.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
