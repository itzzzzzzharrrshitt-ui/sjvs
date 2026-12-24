'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Images,
  Megaphone,
  MessageSquare,
  Plus,
  Trophy,
  Users,
} from 'lucide-react';
import { listDocs, type AdminDoc } from '@/lib/data/admin';
import { formatDate } from '@/lib/format';

type Snapshot = {
  announcements: AdminDoc[];
  albums: AdminDoc[];
  achievements: AdminDoc[];
  enquiries: AdminDoc[];
};

export default function AdminDashboard() {
  const [data, setData] = useState<Snapshot | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [announcements, albums, achievements, enquiries] = await Promise.all([
        listDocs('announcements').catch(() => []),
        listDocs('albums').catch(() => []),
        listDocs('achievements').catch(() => []),
        listDocs('enquiries').catch(() => []),
      ]);
      if (alive) setData({ announcements, albums, achievements, enquiries });
    })();
    return () => {
      alive = false;
    };
  }, []);

  const photos = data?.albums.reduce((sum, album) => sum + ((album.photos as unknown[] | undefined)?.length ?? 0), 0) ?? 0;
  const newEnquiries = data?.enquiries.filter((row) => row.status === 'new').length ?? 0;

  const cards = [
    {
      href: '/admin/announcements',
      label: 'Announcements',
      value: data ? data.announcements.length : '—',
      hint: data ? `${data.announcements.filter((a) => a.published).length} live on the site` : 'loading',
      icon: Megaphone,
    },
    {
      href: '/admin/gallery',
      label: 'Gallery',
      value: data ? data.albums.length : '—',
      hint: `${photos} photographs`,
      icon: Images,
    },
    {
      href: '/admin/achievements',
      label: 'Achievements',
      value: data ? data.achievements.length : '—',
      hint: 'Results, olympiads, sport',
      icon: Trophy,
    },
    {
      href: '/admin/enquiries',
      label: 'Enquiries',
      value: data ? data.enquiries.length : '—',
      hint: `${newEnquiries} unread`,
      icon: MessageSquare,
    },
  ];

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[26px] text-maroon-800">Good to see you</h1>
          <p className="mt-1 text-[13.5px] text-ink/55">
            Everything published from here appears on the public website within a minute.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/announcements" className="btn-primary text-[13px]">
            <Plus className="h-4 w-4" /> New notice
          </Link>
          <Link href="/" target="_blank" className="btn-outline text-[13px]">
            <ExternalLink className="h-4 w-4" /> View site
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group rounded-2xl border border-maroon-900/10 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-card"
          >
            <div className="flex items-start justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-maroon-50 text-maroon-600">
                <card.icon className="h-4 w-4" />
              </span>
              <ArrowRight className="h-4 w-4 text-ink/20 transition group-hover:text-maroon-600" />
            </div>
            <p className="mt-3 font-display text-[26px] leading-none text-maroon-800">{card.value}</p>
            <p className="mt-1.5 text-[12.5px] font-semibold text-ink/60">{card.label}</p>
            <p className="text-[11.5px] text-ink/40">{card.hint}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-maroon-900/10 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-[16px] text-maroon-800">Recent announcements</p>
            <Link href="/admin/announcements" className="link-arrow text-[12px]">
              Manage
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-maroon-900/8">
            {(data?.announcements ?? []).slice(0, 5).map((row) => (
              <li key={row.id} className="flex items-start justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-ink/75">{String(row.title ?? '')}</p>
                  <p className="text-[11px] text-ink/40">{formatDate(String(row.date ?? ''))}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    row.published ? 'bg-emerald-50 text-emerald-700' : 'bg-ink/5 text-ink/40'
                  }`}
                >
                  {row.published ? 'Live' : 'Draft'}
                </span>
              </li>
            ))}
            {data && !data.announcements.length && <li className="py-6 text-center text-[12.5px] text-ink/40">No notices yet.</li>}
          </ul>
        </section>

        <section className="rounded-2xl border border-maroon-900/10 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-[16px] text-maroon-800">Latest enquiries</p>
            <Link href="/admin/enquiries" className="link-arrow text-[12px]">
              Inbox
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-maroon-900/8">
            {(data?.enquiries ?? []).slice(0, 5).map((row) => (
              <li key={row.id} className="flex items-start gap-3 py-2.5">
                <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-maroon-400" />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-ink/75">
                    {String(row.name ?? '')} · {String(row.phone ?? '')}
                  </p>
                  <p className="truncate text-[11.5px] text-ink/45">{String(row.message ?? '')}</p>
                </div>
              </li>
            ))}
            {data && !data.enquiries.length && (
              <li className="py-6 text-center text-[12.5px] text-ink/40">
                No enquiries yet — messages from the contact form arrive here.
              </li>
            )}
          </ul>
        </section>
      </div>

      <section className="mt-4 rounded-2xl border border-maroon-900/10 bg-gradient-to-br from-maroon-700 to-maroon-900 p-6 text-cream">
        <p className="font-display text-[17px]">Keeping the site current</p>
        <ul className="mt-2.5 grid gap-1.5 text-[12.5px] text-cream/70 sm:grid-cols-2">
          <li>• Post circulars the same day they are issued.</li>
          <li>• Mark notices “Draft” until they are approved.</li>
          <li>• Upload album photos after every event.</li>
          <li>• Update toppers and results when CBSE declares them.</li>
        </ul>
      </section>
    </div>
  );
}
