'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Plus, MapPin, FileText, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/register', label: 'Register Missing', icon: Plus },
    { href: '/report', label: 'Report Found', icon: FileText },
    { href: '/map', label: 'Map', icon: MapPin },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 md:hidden bg-primary p-3 rounded-lg text-primary-foreground shadow-lg"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border transition-transform duration-300 z-40 md:relative md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } pt-20 md:pt-0`}
      >
        <div className="p-6 space-y-8">
          <div className="hidden md:block">
            <h2 className="text-xs font-semibold text-sidebar-foreground uppercase tracking-wider mb-4">
              Navigation
            </h2>
          </div>

          <nav className="space-y-2">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive(href)
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{label}</span>
              </Link>
            ))}
          </nav>

          <div className="border-t border-sidebar-border pt-6">
            <div className="bg-sidebar-accent bg-opacity-10 rounded-lg p-4">
              <p className="text-sm text-sidebar-foreground font-semibold mb-2">
                Missing Cases
              </p>
              <p className="text-2xl font-bold text-sidebar-primary">156</p>
              <p className="text-xs text-sidebar-foreground opacity-70 mt-1">Active this month</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
