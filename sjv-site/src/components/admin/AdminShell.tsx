'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  CalendarCheck,
  ExternalLink,
  FileText,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Megaphone,
  Settings,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { Crest } from '@/components/Crest';
import { useRequireAuth, useSignOutHandler } from '@/lib/firebase/auth';

const links = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/announcements', label: 'Announcements', icon: Megaphone },
  { href: '/admin/gallery', label: 'Gallery', icon: Images },
  { href: '/admin/achievements', label: 'Achievements', icon: Trophy },
  { href: '/admin/toppers', label: 'Toppers', icon: CalendarCheck },
  { href: '/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
  { href: '/admin/settings', label: 'Site settings', icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, loading, demo } = useRequireAuth();
  const signOut = useSignOutHandler();
  const [open, setOpen] = useState(false);

  if (pathname === '/admin/login') return <>{children}</>;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <p className="animate-pulse font-display text-lg text-maroon-700">Loading dashboard…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <p className="font-display text-lg text-maroon-700">Redirecting to sign in…</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F7F5F1]">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-maroon-900/10 bg-white transition-transform lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-2.5 border-b border-maroon-900/10 px-4">
          <Crest className="h-8 w-8" />
          <div className="leading-tight">
            <p className="font-display text-[13.5px] font-semibold text-maroon-800">SJV Admin</p>
            <p className="text-[10px] uppercase tracking-[0.14em] text-ink/40">Content manager</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="ml-auto rounded-full p-1.5 text-ink/50 hover:bg-maroon-50 lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="p-2.5">
          {links.map((link) => {
            const active = link.href === '/admin' ? pathname === '/admin' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`mb-0.5 flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13.5px] transition ${
                  active
                    ? 'bg-maroon-600 font-semibold text-cream shadow-sm'
                    : 'text-ink/65 hover:bg-maroon-50 hover:text-maroon-700'
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="mx-2.5 mt-2 rounded-xl bg-cream p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/40">Signed in</p>
          <p className="mt-1 truncate text-[12.5px] text-ink/70">{user.email ?? 'Admin'}</p>
          <div className="mt-2.5 flex flex-col gap-1.5">
            <Link href="/" target="_blank" className="flex items-center gap-1.5 text-[12px] font-medium text-maroon-600 hover:text-maroon-700">
              <ExternalLink className="h-3.5 w-3.5" /> View website
            </Link>
            {!demo && (
              <button
                type="button"
                onClick={signOut}
                className="flex items-center gap-1.5 text-[12px] font-medium text-ink/50 hover:text-maroon-700"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign out
              </button>
            )}
          </div>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-ink/30 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-maroon-900/10 bg-white/90 px-4 backdrop-blur lg:px-7">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-full p-2 text-ink/60 hover:bg-maroon-50 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <p className="font-display text-[15px] text-maroon-800">
            {links.find((l) => (l.href === '/admin' ? pathname === '/admin' : pathname.startsWith(l.href)))?.label ??
              'Dashboard'}
          </p>
          <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-maroon-50 px-3 py-1 text-[11px] font-semibold text-maroon-700 sm:inline-flex">
            <Sparkles className="h-3 w-3" /> St. John Vianney School
          </span>
        </header>

        {demo && (
          <div className="border-b border-gold-500/30 bg-gold-100/70 px-4 py-2.5 text-[12.5px] text-gold-700 lg:px-7">
            <strong className="font-semibold">Preview mode.</strong> Firebase is not connected, so you can browse the
            dashboard but nothing can be saved. Add your Firebase keys to <code className="rounded bg-white/60 px-1">.env.local</code> to
            enable editing — see <code className="rounded bg-white/60 px-1">DEPLOYMENT.md</code>.
          </div>
        )}

        <div className="flex-1 px-4 py-6 lg:px-7 lg:py-8">{children}</div>

        <footer className="border-t border-maroon-900/10 px-4 py-4 text-[11.5px] text-ink/35 lg:px-7">
          <span className="inline-flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5" /> Content changes go live within 60 seconds (ISR revalidation).
          </span>
        </footer>
      </div>
    </div>
  );
}
