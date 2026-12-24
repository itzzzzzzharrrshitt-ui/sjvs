'use client';

import { useState } from 'react';
import { Award } from 'lucide-react';
import { Avatar } from './ui';
import type { Topper } from '@/lib/types';

/** Class X / XII tabbed topper board. */
export function TopperTabs({ toppers }: { toppers: Topper[] }) {
  const classes = Array.from(new Set(toppers.map((t) => t.className))).sort((a, b) =>
    a === 'X' ? -1 : b === 'X' ? 1 : a.localeCompare(b),
  );
  const [active, setActive] = useState<'X' | 'XII' | string>(classes[0] ?? 'X');
  const list = toppers.filter((t) => t.className === active).sort((a, b) => b.percentage - a.percentage);

  return (
    <div>
      <div className="flex items-center gap-2">
        {classes.map((className) => (
          <button
            key={className}
            type="button"
            onClick={() => setActive(className)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              active === className
                ? 'bg-maroon-600 text-cream shadow-lift'
                : 'border border-maroon-900/15 text-maroon-700 hover:bg-maroon-50'
            }`}
          >
            Class {className}
          </button>
        ))}
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((topper, index) => (
          <article
            key={topper.id}
            className={`card relative overflow-hidden p-4 text-center transition hover:shadow-lift ${
              index === 0 ? 'ring-2 ring-gold-400/70' : ''
            }`}
          >
            {index === 0 && (
              <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-gold-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-700">
                <Award className="h-3 w-3" /> Topper
              </span>
            )}
            <div className="flex justify-center pt-2">
              <Avatar name={topper.name} src={topper.photo} size="md" tone={index === 0 ? 'gold' : 'maroon'} />
            </div>
            <h3 className="mt-3 text-[13.5px] font-semibold uppercase tracking-wide text-ink/80">{topper.name}</h3>
            <p className="mt-1 font-display text-xl text-maroon-700">{topper.percentage}%</p>
            <p className="mt-0.5 text-[11.5px] text-ink/45">
              Class {topper.className}
              {topper.stream ? ` · ${topper.stream}` : ''}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
