'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Library, ChartNoAxesColumn } from 'lucide-react';
import { cn } from '@/lib/utils';

const items = [
  { label: 'Home', icon: Home, href: '/' },
  { label: 'Search', icon: Search, href: '/search' },
  { label: 'Chart', icon: ChartNoAxesColumn, href: '/zing-chart' },
  { label: 'Library', icon: Library, href: '/library' },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-800 bg-black/95 backdrop-blur-xl">
      <div className="grid grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium',
              pathname === item.href ? 'text-white' : 'text-zinc-500'
            )}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

