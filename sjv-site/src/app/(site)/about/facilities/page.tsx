import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Icon } from '@/components/Icon';
import { PhotoTile } from '@/components/ui';
import { getFacilities } from '@/lib/data/content';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Facilities',
  description:
    'Computer, physics, chemistry and biology laboratories, library, music room, smart classrooms and sports ground at St. John Vianney School, Gwalior.',
};

export default async function FacilitiesPage() {
  const facilities = await getFacilities();

  return (
    <>
      <PageHero
        eyebrow="Campus & facilities"
        title="Rooms built for doing"
        subtitle="Every laboratory, the library, the music room and the ground are timetabled into the school week — they are part of the curriculum, not a reward."
        breadcrumb={[{ label: 'About', href: '/about' }, { label: 'Facilities' }]}
      />

      <div className="container-page py-12 lg:py-16">
        <div className="space-y-5">
          {facilities.map((facility, index) => (
            <article
              key={facility.id}
              className={`card grid gap-6 overflow-hidden p-6 sm:p-7 md:grid-cols-[220px_1fr] md:items-center ${
                index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div className="h-40 overflow-hidden rounded-xl md:h-36">
                {facility.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={facility.image} alt={facility.title} className="h-full w-full object-cover" />
                ) : (
                  <PhotoTile index={index} className="h-full w-full" />
                )}
              </div>
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-maroon-50 text-maroon-600">
                  <Icon name={facility.icon} className="h-5 w-5" />
                </span>
                <h2 className="mt-3 font-display text-[20px] text-maroon-800">{facility.title}</h2>
                <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-ink/60">{facility.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { title: 'Safety', body: 'First-aid room, fire extinguishers in every block, and trained staff on duty at all times.' },
            { title: 'Transport', body: 'School bus routes across Gwalior with attendants on each bus. Route details at the office.' },
            { title: 'Dining & water', body: 'Clean drinking water on every floor and a supervised canteen serving fresh snacks.' },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-maroon-900/10 bg-white p-5">
              <p className="font-display text-[16px] text-maroon-700">{item.title}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
