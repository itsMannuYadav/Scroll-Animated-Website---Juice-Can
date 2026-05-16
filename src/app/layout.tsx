import type { Metadata } from 'next';
import './globals.css';
import { VariantProvider } from '@/context/VariantContext';

export const metadata: Metadata = {
  title: 'Olipop | Modern Functional Soda',
  description: 'A modern functional soda brand inspired by classic flavors, made with better ingredients.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <VariantProvider>
          {children}
        </VariantProvider>
      </body>
    </html>
  );
}
