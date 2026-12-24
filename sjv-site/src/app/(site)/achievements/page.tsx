import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { PhotoTile } from '@/components/ui';
import { getAchievements } from '@/lib/data/content';
import { formatDate } from '@/lib/format';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Achievements',
  description:
    'Board results, olympiads, sports and cultural achievements of St. John Vianney School, Gwalior.',
};

export default async function AchievementsPage() {
  const achievements = await getAchievements();

  return (
    <>
      <PageHero
        eyebrow="Achievements"
        title="What our students keep proving"
        subtitle="Recorded as it happens — board results, olympiads, tournaments and cultural festivals."
        breadcrumb={[{ label: 'Academics', href: '/achievements' }, { label: 'Achievements' }]}
      />

      <div className="container-page py-12 lg:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement, index) => (
            <article key={achievement.id} className="card overflow-hidden transition hover:shadow-lift">
              <div className="h-40 overflow-hidden">
                {achievement.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={achievement.imageUrl} alt={achievement.title} className="h-full w-full object-cover" />
                ) : (
                  <PhotoTile index={index} className="h-full w-full" rounded="rounded-none" />
                )}
              </div>
              <div className="p-5">
                {achievement.category && (
                  <span className="inline-block rounded-full bg-maroon-50 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-maroon-600">
                    {achievement.category}
                  </span>
                )}
                <h2 className="mt-2 font-display text-[17px] leading-snug text-maroon-800">{achievement.title}</h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60">{achievement.description}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] text-ink/40">
                  <CalendarDays className="h-3.5 w-3.5" /> {formatDate(achievement.date, 'long')}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-maroon-900/10 bg-white p-6 sm:flex-row">
          <div>
            <p className="font-display text-[18px] text-maroon-800">Looking for the board examination toppers?</p>
            <p className="mt-1 text-[13.5px] text-ink/55">Class X and Class XII results are published separately.</p>
          </div>
          <Link href="/achievements/toppers" className="btn-primary shrink-0">
            View toppers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
