'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserButton } from '@clerk/nextjs';

const NAV = [
  { href: '/', label: 'Overview', icon: '◉' },
  { href: '/targets', label: 'Targets', icon: '◎' },
  { href: '/bots', label: 'Bots', icon: '⚙' },
  { href: '/findings', label: 'Findings', icon: '⚠' },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="w-56 bg-gray-900 border-r border-gray-800 flex flex-col p-4">
      <h1 className="text-green-400 font-bold text-lg mb-8 tracking-wide">CRAWLER</h1>
      <nav className="flex-1 space-y-1">
        {NAV.map(n => (
          <Link key={n.href} href={n.href}
            className={`flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors ${
              path === n.href
                ? 'bg-gray-800 text-green-400'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
            }`}>
            <span>{n.icon}</span>{n.label}
          </Link>
        ))}
      </nav>
      <div className="pt-4 border-t border-gray-800">
        <UserButton />
      </div>
    </aside>
  );
}
