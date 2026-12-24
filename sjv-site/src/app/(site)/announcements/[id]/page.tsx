import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarDays, Download, ExternalLink, Pin, User } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { getAnnouncement, getAnnouncements, getSettings, seedData } from '@/lib/data/content';
import { formatDate } from '@/lib/format';

export const revalidate = 60;

export function generateStaticParams() {
  return seedData.announcements.map((notice) => ({ id: notice.id }));
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const notice = await getAnnouncement(params.id);
  return {
    title: notice?.title ?? 'Notice',
    description: notice?.body.slice(0, 150),
  };
}

export default async function AnnouncementPage({ params }: { params: { id: string } }) {
  const [notice, all, settings] = await Promise.all([
    getAnnouncement(params.id),
    getAnnouncements(),
    getSettings(),
  ]);
  if (!notice) notFound();

  const related = all.filter((item) => item.id !== notice.id).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Notice board"
        title={notice.title}
        breadcrumb={[{ label: 'Announcements', href: '/announcements' }, { label: 'Notice' }]}
      />
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_320px] lg:py-16">
        <article className="card p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-maroon-900/10 pb-5 text-[12px] text-ink/50">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-maroon-500" /> {formatDate(notice.date, 'long')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-maroon-500" /> {notice.author ?? 'School office'}
            </span>
            {notice.pinned && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-700">
                <Pin className="h-2.5 w-2.5" /> Pinned
              </span>
            )}
          </div>

          <div className="prose-school mt-6 space-y-4">
            {notice.body.split(/\n+/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {(notice.linkUrl || notice.attachmentUrl) && (
            <div className="mt-7 flex flex-wrap gap-2.5">
              {notice.linkUrl && (
                <a
                  href={notice.linkUrl}
                  target={notice.linkUrl.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="btn-primary"
                >
                  {notice.linkLabel ?? 'Open link'} <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {notice.attachmentUrl && (
                <a href={notice.attachmentUrl} target="_blank" rel="noreferrer" className="btn-outline">
                  <Download className="h-4 w-4" /> Download attachment
                </a>
              )}
            </div>
          )}

          <div className="mt-8 border-t border-maroon-900/10 pt-5">
            <Link href="/announcements" className="link-arrow">
              <ArrowLeft className="h-4 w-4" /> All announcements
            </Link>
          </div>
        </article>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">More notices</p>
            <div className="mt-3 space-y-3">
              {related.map((item) => (
                <Link key={item.id} href={`/announcements/${item.id}`} className="group block">
                  <p className="text-[13.5px] font-medium leading-snug text-ink/75 group-hover:text-maroon-700">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink/40">{formatDate(item.date)}</p>
                </Link>
              ))}
            </div>
            <Link href="/announcements" className="link-arrow mt-4 text-[12.5px]">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl bg-maroon-800 p-5 text-cream">
            <p className="font-display text-[16px]">Need help from the office?</p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-cream/65">{settings.phones.join(' · ')}</p>
            <p className="text-[12.5px] text-cream/65">{settings.email}</p>
            <Link href="/contact" className="btn mt-3 w-full bg-gold-400 text-maroon-800 hover:bg-gold-300">
              Contact the school
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
