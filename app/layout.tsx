import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Lumina Solar — Energia inteligente para o seu futuro | Campinas e região',
  description:
    'Projetos personalizados, instalação e manutenção de sistemas de energia solar fotovoltaica para residências e empresas em Campinas e região, SP. Solicite seu orçamento.',
  openGraph: {
    title: 'Lumina Solar — Energia inteligente para o seu futuro',
    description:
      'Projetos personalizados, instalação e manutenção de sistemas de energia solar fotovoltaica para residências e empresas em Campinas e região, SP.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumina Solar — Energia inteligente para o seu futuro',
    description:
      'Projetos de energia solar personalizados para residências e empresas em Campinas e região, SP.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${inter.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased selection:bg-secondary selection:text-on-secondary overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
