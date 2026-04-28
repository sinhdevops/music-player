import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import Player from '@/components/player/Player';
import MobileNav from '@/components/layout/MobileNav';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Nhac cua Sinh',
  description: 'Ung dung nghe nhac cua Sinh.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#000000] text-white antialiased overflow-hidden`}>
        <div className="flex h-screen w-full flex-col">
          <div className="flex flex-1 overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto bg-gradient-to-b from-[#0f172a] to-zinc-950 pb-40 md:pb-32">
              {children}
            </main>
          </div>
          <Player />
          <MobileNav />
        </div>
      </body>
    </html>
  );
}
