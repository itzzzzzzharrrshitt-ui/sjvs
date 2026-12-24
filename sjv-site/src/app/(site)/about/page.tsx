import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProsePage } from '@/components/ProsePage';
import { getPage, getSettings } from '@/lib/data/content';

export const revalidate = 120;

export const metadata: Metadata = {
  title: 'About the School',
  description:
    'St. John Vianney School, Purani Chawani, Gwalior — an unaided Christian minority institution founded in 2003, CBSE affiliated (1030452), Nursery to Class XII.',
};

export default async function AboutPage() {
  const [page, settings] = await Promise.all([getPage('about'), getSettings()]);
  if (!page) notFound();

  return (
    <ProsePage page={page} settings={settings} eyebrow="About us" currentHref="/about">
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { value: settings.established, label: 'Founded' },
          { value: 'NUR–XII', label: 'Classes offered' },
          { value: 'CBSE', label: 'Board' },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-maroon-900/10 bg-white px-4 py-4 text-center">
            <p className="font-display text-xl text-maroon-700">{item.value}</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/45">{item.label}</p>
          </div>
        ))}
      </div>
    </ProsePage>
  );
}
