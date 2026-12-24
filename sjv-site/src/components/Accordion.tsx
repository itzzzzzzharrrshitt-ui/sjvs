'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

export function Accordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-maroon-900/10 overflow-hidden rounded-2xl border border-maroon-900/10 bg-white">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-maroon-50/60"
            >
              <span className="font-display text-[16px] text-maroon-800">{item.question}</span>
              <Plus className={`h-4 w-4 shrink-0 text-maroon-600 transition ${isOpen ? 'rotate-45' : ''}`} />
            </button>
            {isOpen && <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-ink/65">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
