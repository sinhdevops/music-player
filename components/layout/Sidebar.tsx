'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Library, Heart, PlusSquare, Music2, ChartNoAxesColumn } from 'lucide-react';
import { cn } from '@/lib/utils';

const Sidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { label: 'Trang chu', icon: Home, href: '/' },
    { label: 'Tim kiem', icon: Search, href: '/search' },
    { label: 'Zing Chart', icon: ChartNoAxesColumn, href: '/zing-chart' },
    { label: 'Thu vien', icon: Library, href: '/library' },
  ];

  const secondaryItems = [
    { label: 'Tao Playlist', icon: PlusSquare, href: '/playlists/new' },
    { label: 'Bai hat da thich', icon: Heart, href: '/collection/tracks' },
  ];

  return (
    <aside className="hidden md:flex w-64 flex-col bg-black p-6 gap-8 border-r border-zinc-900">
      <Link href="/" className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <Music2 className="text-white fill-current" size={20} />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">Nhac cua Sinh</span>
      </Link>

      <nav className="flex flex-col gap-4">
        <h2 className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold px-2">Menu</h2>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-2 py-1 text-sm font-medium transition-colors hover:text-white',
              pathname === item.href ? 'text-white' : 'text-zinc-400'
            )}
          >
            <item.icon size={20} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-4">
        <h2 className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold px-2">Danh sach phat</h2>
        <div className="flex flex-col gap-4">
          {secondaryItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-2 py-1 text-sm font-medium transition-colors hover:text-white',
                pathname === item.href ? 'text-white' : 'text-zinc-400'
              )}
            >
              <item.icon size={20} className={item.label === 'Bai hat da thich' ? 'text-indigo-500' : ''} />
              {item.label}
            </Link>
          ))}
        </div>
        <div className="mt-4 border-t border-zinc-900 pt-4 flex flex-col gap-3">
          {['Discover Weekly', 'Release Radar', 'Daily Mix 1', 'Chill Vibes'].map((playlist) => (
            <Link
              key={playlist}
              href="#"
              className="text-sm px-2 text-zinc-400 hover:text-white transition-colors truncate"
            >
              {playlist}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
