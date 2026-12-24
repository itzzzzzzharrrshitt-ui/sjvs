'use client';

import Link from 'next/link';
import { Megaphone } from 'lucide-react';
import type { Announcement } from '@/lib/types';

/** Continuously scrolling notice strip. Duplicated track for a seamless loop. */
export function Ticker({ items }: { items: Announcement[] }) {
  if (!items.length) return null;
  const track = [...items, ...items];

  return (
    <div className="relative flex items-center overflow-hidden border-y border-maroon-900/10 bg-maroon-700 text-cream">
      <div className="z-10 flex shrink-0 items-center gap-2 bg-gold-400 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-maroon-800">
        <Megaphone className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Latest</span>
      </div>
      <div className="group relative flex-1 overflow-hidden py-2.5">
        <div className="flex w-max animate-marquee items-center gap-10 group-hover:[animation-play-state:paused]">
          {track.map((item, index) => (
            <Link
              key={`${item.id}-${index}`}
              href={`/announcements/${item.id}`}
              className="flex items-center gap-2.5 whitespace-nowrap text-[13px] text-cream/85 transition hover:text-cream"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-300" />
              <span className="font-medium">{item.title}</span>
              <span className="text-cream/45">·</span>
              <span className="text-[11.5px] uppercase tracking-wider text-cream/55">{item.author ?? 'Office'}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
