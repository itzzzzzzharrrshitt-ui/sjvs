'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Mail, Menu, Phone, Wallet, X } from 'lucide-react';
import { Crest } from './Crest';
import { navigation, defaultSettings } from '@/lib/site';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40">
      {/* Utility strip */}
      <div className="hidden bg-maroon-800 text-cream/85 md:block">
        <div className="container-page flex h-9 items-center justify-between text-[12px]">
          <div className="flex items-center gap-5">
            <a href={`tel:${defaultSettings.phones[0].replace(/\s/g, '')}`} className="flex items-center gap-1.5 hover:text-gold-200">
              <Phone className="h-3.5 w-3.5" /> {defaultSettings.phones[0]}
            </a>
            <a href={`mailto:${defaultSettings.email}`} className="flex items-center gap-1.5 hover:text-gold-200">
              <Mail className="h-3.5 w-3.5" /> {defaultSettings.email}
            </a>
            <span className="hidden lg:inline text-cream/60">Affiliation No. {defaultSettings.affiliationNo}</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/mandatory-disclosure" className="hover:text-gold-200">
              Mandatory Disclosure
            </Link>
            <a href={defaultSettings.tcVerificationUrl} target="_blank" rel="noreferrer" className="hover:text-gold-200">
              Verify TC
            </a>
            <Link href="/admin" className="text-gold-200/90 hover:text-gold-200">
              Staff Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`border-b bg-cream/95 backdrop-blur transition-shadow ${
          scrolled ? 'border-maroon-900/10 shadow-[0_10px_30px_-20px_rgba(69,10,19,.5)]' : 'border-transparent'
        }`}
      >
        <div className="container-page flex h-[68px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Crest className="h-11 w-11 shrink-0" />
            <span className="leading-tight">
              <span className="block font-display text-[17px] font-semibold tracking-tight text-maroon-700 sm:text-[19px]">
                St. John Vianney School
              </span>
              <span className="block text-[10.5px] font-medium uppercase tracking-[0.18em] text-ink/45">
                Purani Chawani · Gwalior
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {navigation.map((item) => (
              <div key={item.label} className="group relative">
                {item.children ? (
                  <>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-1 rounded-full px-3 py-2 text-[13.5px] font-medium transition ${
                        isActive(item.href) ? 'bg-maroon-50 text-maroon-700' : 'text-ink/70 hover:bg-maroon-50 hover:text-maroon-700'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5 opacity-50 transition group-hover:rotate-180" />
                    </Link>
                    <div className="invisible absolute left-0 top-full w-60 translate-y-1 pt-2 opacity-0 transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="overflow-hidden rounded-2xl border border-maroon-900/10 bg-white p-1.5 shadow-lift">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block rounded-xl px-3 py-2 text-[13.5px] text-ink/75 transition hover:bg-maroon-50 hover:text-maroon-700"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`block rounded-full px-3 py-2 text-[13.5px] font-medium transition ${
                      isActive(item.href) ? 'bg-maroon-50 text-maroon-700' : 'text-ink/70 hover:bg-maroon-50 hover:text-maroon-700'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={defaultSettings.feePaymentUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-gold-400 px-4 py-2 text-[13px] font-semibold text-maroon-800 shadow-sm transition hover:bg-gold-300 sm:inline-flex"
            >
              <Wallet className="h-4 w-4" /> Pay Fees
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-maroon-900/15 text-maroon-700 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto border-t border-maroon-900/10 bg-cream lg:hidden">
          <div className="container-page py-4">
            <nav className="space-y-1">
              {navigation.map((item) => (
                <div key={item.label} className="border-b border-maroon-900/8 py-1">
                  <div className="flex items-center justify-between">
                    <Link href={item.href} className="flex-1 py-2.5 font-display text-[17px] text-maroon-700">
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        onClick={() => setOpenGroup((g) => (g === item.label ? null : item.label))}
                        className="rounded-full p-2 text-maroon-600"
                      >
                        <ChevronDown className={`h-4 w-4 transition ${openGroup === item.label ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>
                  {item.children && openGroup === item.label && (
                    <div className="mb-2 ml-1 space-y-1 border-l border-maroon-200 pl-3">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} className="block py-2 text-sm text-ink/70">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className="mt-5 grid gap-2">
              <a href={defaultSettings.feePaymentUrl} target="_blank" rel="noreferrer" className="btn-primary w-full">
                Pay Fees Online
              </a>
              <Link href="/admissions" className="btn-outline w-full">
                Admissions 2027–28
              </Link>
              <Link href="/admin" className="btn-ghost w-full">
                Staff Login
              </Link>
            </div>
            <div className="mt-5 space-y-1 pb-8 text-sm text-ink/60">
              <p>{defaultSettings.address}</p>
              <p>
                {defaultSettings.phones.join(' · ')} · {defaultSettings.email}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
