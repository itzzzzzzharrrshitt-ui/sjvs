'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, Pin, Search, Users } from 'lucide-react';
import { dateParts, excerpt } from '@/lib/format';
import type { Announcement } from '@/lib/types';

export function NoticeList({ notices }: { notices: Announcement[] }) {
  const [query, setQuery] = useState('');
  const [year, setYear] = useState<string>('all');

  const years = useMemo(
    () => Array.from(new Set(notices.map((n) => new Date(n.date).getUTCFullYear()))).sort((a, b) => b - a),
    [notices],
  );

  const filtered = notices.filter((notice) => {
    const matchesYear = year === 'all' || String(new Date(notice.date).getUTCFullYear()) === year;
    const haystack = `${notice.title} ${notice.body}`.toLowerCase();
    return matchesYear && haystack.includes(query.toLowerCase());
  });

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search notices…"
            aria-label="Search notices"
            className="w-full rounded-full border border-maroon-900/15 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-maroon-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setYear('all')}
            className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition ${
              year === 'all' ? 'bg-maroon-600 text-cream' : 'border border-maroon-900/15 text-ink/60 hover:bg-maroon-50'
            }`}
          >
            All
          </button>
          {years.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setYear(String(option))}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition ${
                year === String(option)
                  ? 'bg-maroon-600 text-cream'
                  : 'border border-maroon-900/15 text-ink/60 hover:bg-maroon-50'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 space-y-3">
        {filtered.map((notice) => {
          const parts = dateParts(notice.date);
          return (
            <Link
              key={notice.id}
              href={`/announcements/${notice.id}`}
              className="card group flex gap-5 p-5 transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-maroon-600 text-cream">
                <span className="font-display text-xl leading-none">{parts.day}</span>
                <span className="mt-1 text-[9.5px] font-bold tracking-[0.12em]">{parts.month}</span>
                <span className="text-[9px] tracking-wider text-cream/60">{parts.year}</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-[17px] leading-snug text-maroon-800 group-hover:text-maroon-600">
                    {notice.title}
                  </h2>
                  {notice.pinned && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold-400/20 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-gold-700">
                      <Pin className="h-2.5 w-2.5" /> Pinned
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/60">{excerpt(notice.body, 180)}</p>
                <div className="mt-2.5 flex items-center gap-4 text-[11.5px] text-ink/40">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" /> {notice.author ?? 'School office'}
                  </span>
                  <span className="link-arrow text-[12px]">
                    Read notice <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
        {!filtered.length && (
          <div className="card p-10 text-center">
            <p className="font-display text-lg text-maroon-800">No notices match that search.</p>
            <p className="mt-1 text-sm text-ink/55">Try a different word or clear the year filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
