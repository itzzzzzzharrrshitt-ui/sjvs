import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Avatar, Prose } from '@/components/ui';
import { getMentors, getPage, getSettings } from '@/lib/data/content';
import { excerpt } from '@/lib/format';

export const revalidate = 120;

export const metadata: Metadata = {
  title: "Principal's Message",
  description:
    "A message from Rev. Fr. Joseph M.A., Principal of St. John Vianney School, Gwalior, to students, parents and staff.",
};

export default async function PrincipalMessagePage() {
  const [page, mentors, settings] = await Promise.all([
    getPage('principal-message'),
    getMentors(),
    getSettings(),
  ]);
  if (!page) notFound();

  const principal = mentors.find((m) => /principal/i.test(m.role) && !/vice/i.test(m.role)) ?? mentors[0];
  const body = page.paragraphs;
  const signature = body.slice(-2);
  const content = body.slice(0, -2);

  return (
    <>
      <PageHero
        eyebrow="From the Principal's desk"
        title={page.title}
        subtitle={page.subtitle}
        breadcrumb={[{ label: "Principal's Message" }]}
      />
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_320px] lg:py-16">
        <article>
          <div className="card overflow-hidden">
            <div className="flex items-center gap-4 border-b border-maroon-900/10 bg-gradient-to-r from-maroon-50 to-white px-6 py-5">
              <Avatar name={principal?.name ?? 'Principal'} src={principal?.photo} size="md" />
              <div>
                <p className="font-display text-[17px] text-maroon-800">{principal?.name}</p>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-600">
                  {principal?.role}
                </p>
              </div>
            </div>
            <div className="px-6 py-7 sm:px-9 sm:py-9">
              <Prose paragraphs={content} />
              <div className="mt-8 border-t border-maroon-900/10 pt-6">
                <p className="font-display text-[17px] text-maroon-800">{signature[0]}</p>
                <p className="text-[12.5px] uppercase tracking-[0.16em] text-ink/45">{signature[1]}</p>
              </div>
            </div>
          </div>
        </article>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl bg-maroon-800 p-6 text-cream">
            <Quote className="h-6 w-6 text-gold-400/70" />
            <p className="mt-3 font-display text-[17px] leading-snug">
              Learn to love and to serve — and let this remain the root and foundation of all we do.
            </p>
            <p className="mt-3 text-[12px] uppercase tracking-[0.16em] text-cream/45">{principal?.name}</p>
          </div>

          <div className="card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">Leadership</p>
            <ul className="mt-3 space-y-3">
              {mentors.map((mentor) => (
                <li key={mentor.id} className="flex items-start gap-3">
                  <Avatar name={mentor.name} src={mentor.photo} size="sm" />
                  <div>
                    <p className="text-[13.5px] font-medium text-ink/80">{mentor.name}</p>
                    <p className="text-[11px] uppercase tracking-wider text-ink/40">{mentor.role}</p>
                    {mentor.message && (
                      <p className="mt-1 text-[11.5px] leading-snug text-ink/45">{excerpt(mentor.message, 70)}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/about/management" className="btn-outline w-full">
            About our management <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="px-1 text-[11.5px] leading-relaxed text-ink/40">
            {settings.schoolName} · CBSE {settings.affiliationNo} · {settings.address}
          </p>
        </aside>
      </div>
    </>
  );
}
