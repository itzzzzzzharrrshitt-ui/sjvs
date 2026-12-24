'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Photo } from '@/lib/types';
import { PhotoTile } from './ui';

/** Responsive photo grid with a keyboard-navigable lightbox. */
export function GalleryGrid({ photos, columns = 3 }: { photos: Photo[]; columns?: 2 | 3 | 4 }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') setActive((i) => (i === null ? null : (i + 1) % photos.length));
      if (event.key === 'ArrowLeft') setActive((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, photos.length]);

  const gridCols = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-2 lg:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-4',
  }[columns];

  return (
    <>
      <div className={`grid grid-cols-1 gap-4 ${gridCols}`}>
        {photos.map((photo, index) => (
          <button
            key={`${photo.url}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-maroon-900/10 text-left shadow-card transition hover:shadow-lift"
          >
            {photo.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo.url}
                alt={photo.caption ?? ''}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
              />
            ) : (
              <PhotoTile
                index={index}
                caption={photo.caption}
                className="h-full w-full"
                rounded="rounded-2xl"
              />
            )}
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent p-3 text-[12px] font-medium text-cream opacity-0 transition group-hover:opacity-100">
              {photo.caption ?? 'View photo'}
            </span>
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 text-cream hover:bg-cream/25"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Previous"
            onClick={(event) => {
              event.stopPropagation();
              setActive((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
            }}
            className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream/15 text-cream hover:bg-cream/25"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="max-h-[85vh] w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            {photos[active].url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photos[active].url}
                alt={photos[active].caption ?? ''}
                className="max-h-[78vh] w-full rounded-xl object-contain"
              />
            ) : (
              <PhotoTile
                index={active}
                caption={photos[active].caption}
                className="aspect-[16/10] w-full"
                rounded="rounded-xl"
              />
            )}
            <p className="mt-3 text-center text-sm text-cream/80">
              {photos[active].caption} · {active + 1} / {photos.length}
            </p>
          </div>
          <button
            type="button"
            aria-label="Next"
            onClick={(event) => {
              event.stopPropagation();
              setActive((i) => (i === null ? null : (i + 1) % photos.length));
            }}
            className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream/15 text-cream hover:bg-cream/25"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}
