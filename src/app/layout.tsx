import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Negócios Online',
  description: 'Landing page moderna e focada em conversão para acelerar vendas online.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
