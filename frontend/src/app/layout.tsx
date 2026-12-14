import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'CampusPulse School — Student & Class Portal',
  description: 'School enrollment, class directory, and staff JWT portal',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
