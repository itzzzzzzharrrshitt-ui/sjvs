import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Crest } from './Crest';
import { defaultSettings } from '@/lib/site';

const year = new Date().getFullYear();

const linkGroups = [
  {
    title: 'About',
    links: [
      { label: 'About the School', href: '/about' },
      { label: 'Vision & Mission', href: '/about/vision-mission' },
      { label: 'School History', href: '/about/history' },
      { label: 'Management', href: '/about/management' },
      { label: 'Facilities', href: '/about/facilities' },
    ],
  },
  {
    title: 'Academics',
    links: [
      { label: 'Achievements', href: '/achievements' },
      { label: 'Toppers', href: '/achievements/toppers' },
      { label: 'Notices & Circulars', href: '/announcements' },
      { label: 'Mandatory Disclosure', href: '/mandatory-disclosure' },
      { label: 'Admissions', href: '/admissions' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-maroon-800 text-cream/80">
      <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-maroon-600/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="container-page relative py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <Crest className="h-12 w-12" />
              <div>
                <p className="font-display text-lg font-semibold text-cream">St. John Vianney School</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-gold-200/80">
                  Est. {defaultSettings.established} · CBSE {defaultSettings.affiliationNo}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/65">
              An unaided Christian minority institution in Purani Chawani, Gwalior. Our motto,{' '}
              <span className="italic text-gold-200">Learn to Love &amp; Serve</span>, is the root and foundation of
              life.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={defaultSettings.feePaymentUrl} target="_blank" rel="noreferrer" className="btn bg-gold-400 text-maroon-800 hover:bg-gold-300">
                Pay Fees
              </a>
              <a href={defaultSettings.tcVerificationUrl} target="_blank" rel="noreferrer" className="btn border border-cream/25 text-cream/85 hover:bg-cream/10">
                Verify TC
              </a>
            </div>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-200/80">{group.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-cream/70 transition hover:text-cream">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-200/80">Reach Us</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <span className="text-cream/70">{defaultSettings.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <span className="text-cream/70">
                  {defaultSettings.phones.map((phone, index) => (
                    <span key={phone}>
                      {index > 0 && ' · '}
                      <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-cream">
                        {phone}
                      </a>
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <a href={`mailto:${defaultSettings.email}`} className="text-cream/70 hover:text-cream">
                  {defaultSettings.email}
                </a>
              </li>
            </ul>
            <a
              href={defaultSettings.mapLink}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-200 hover:text-gold-100"
            >
              Get directions <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/10 pt-6 text-[12px] text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} St. John Vianney School, Gwalior. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/admin" className="hover:text-cream/80">
              Staff Login
            </Link>
            <Link href="/contact" className="hover:text-cream/80">
              Contact
            </Link>
            <span className="text-cream/35">Built with Next.js · Hosted on Vercel · Firebase</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
