import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Test Bot Menu - Monorepo',
  description: 'Next.js Frontend & Go Backend Monorepo for Railway',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
        {children}
      </body>
    </html>
  );
}
