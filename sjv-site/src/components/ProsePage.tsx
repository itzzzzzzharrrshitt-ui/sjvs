import Link from 'next/link';
import { ArrowRight, Award, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Prose } from '@/components/ui';
import type { ContentPage, SiteSettings } from '@/lib/types';

const aboutLinks = [
  { label: 'About the School', href: '/about' },
  { label: 'Vision & Mission', href: '/about/vision-mission' },
  { label: 'School History', href: '/about/history' },
  { label: 'Management', href: '/about/management' },
  { label: 'Facilities', href: '/about/facilities' },
];

/** Shared two-column layout for every text-driven page. */
export function ProsePage({
  page,
  settings,
  eyebrow,
  currentHref,
  children,
}: {
  page: ContentPage;
  settings: SiteSettings;
  eyebrow?: string;
  currentHref?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={page.title}
        subtitle={page.subtitle}
        breadcrumb={[{ label: page.title }]}
      />
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_320px] lg:py-16">
        <article>
          <Prose paragraphs={page.paragraphs} />
          {children}
        </article>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">At a glance</p>
            <ul className="mt-3 space-y-3 text-[13.5px]">
              <li className="flex items-start gap-2.5">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                <span className="text-ink/65">
                  CBSE Affiliation No. <strong className="font-semibold text-maroon-700">{settings.affiliationNo}</strong>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                <span className="text-ink/65">{settings.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                <span className="text-ink/65">{settings.phones.join(' · ')}</span>
              </li>
            </ul>
          </div>

          <div className="card overflow-hidden">
            <p className="border-b border-maroon-900/10 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">
              About the school
            </p>
            <nav className="p-2">
              {aboutLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-[13.5px] transition ${
                    currentHref === link.href
                      ? 'bg-maroon-50 font-semibold text-maroon-700'
                      : 'text-ink/65 hover:bg-maroon-50/60 hover:text-maroon-700'
                  }`}
                >
                  {link.label}
                  <ArrowRight className="h-3.5 w-3.5 opacity-40" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="rounded-2xl bg-maroon-800 p-5 text-cream">
            <p className="font-display text-[17px] leading-snug">Questions about admission?</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-cream/65">
              The school office is open Monday to Saturday, 9:00 am to 1:00 pm.
            </p>
            <Link href="/contact" className="btn mt-3 w-full bg-gold-400 text-maroon-800 hover:bg-gold-300">
              Contact us
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
