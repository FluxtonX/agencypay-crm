import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Agency Pay CRM',
  description: 'Modern, fast, scalable CRM for agencies.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased flex text-slate-800`}>
        <Sidebar />
        <main className="flex-1 min-w-0 transition-all duration-300 ml-[68px] lg:ml-[240px]">
          {children}
        </main>
      </body>
    </html>
  );
}

