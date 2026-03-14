import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'MTY Online Shop',
  description: 'Adult retail storefront with secure checkout and local delivery'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
