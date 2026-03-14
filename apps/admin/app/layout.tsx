import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'MTY Admin',
  description: 'Operations dashboard for orders, inventory, and delivery'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
