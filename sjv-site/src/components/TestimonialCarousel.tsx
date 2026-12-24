'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Avatar } from './ui';
import type { Testimonial } from '@/lib/types';

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  if (!items.length) return null;
  const item = items[index % items.length];

  const move = (delta: number) => setIndex((current) => (current + delta + items.length) % items.length);

  return (
    <div className="relative">
      <div className="rounded-3xl border border-cream/15 bg-cream/[0.06] p-7 backdrop-blur sm:p-10">
        <Quote className="h-8 w-8 text-gold-400/60" />
        <blockquote className="mt-4 font-display text-[19px] leading-[1.55] text-cream sm:text-[24px]">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
        <div className="mt-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar name={item.name} src={item.photo} size="sm" tone="gold" />
            <div>
              <p className="text-sm font-semibold text-cream">{item.name}</p>
              <p className="text-[12px] text-cream/55">{item.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 text-cream/75 transition hover:bg-cream/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 text-cream/75 transition hover:bg-cream/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="mt-5 flex justify-center gap-1.5">
        {items.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show testimonial ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-gold-300' : 'w-1.5 bg-cream/25'}`}
          />
        ))}
      </div>
    </div>
  );
}
