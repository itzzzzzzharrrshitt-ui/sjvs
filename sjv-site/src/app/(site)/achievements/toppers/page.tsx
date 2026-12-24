import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { TopperTabs } from '@/components/TopperTabs';
import { getToppers } from '@/lib/data/content';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Toppers',
  description:
    'Class X and Class XII board examination toppers of St. John Vianney School, Gwalior, with subject streams and percentages.',
};

export default async function ToppersPage() {
  const toppers = await getToppers();
  const years = Array.from(new Set(toppers.map((t) => t.year))).sort().reverse();

  return (
    <>
      <PageHero
        eyebrow={`Board results · ${years.join(', ')}`}
        title="Our toppers"
        subtitle="Percentages as declared by the Central Board of Secondary Education. Photographs are added by the school office."
        breadcrumb={[{ label: 'Achievements', href: '/achievements' }, { label: 'Toppers' }]}
      />

      <div className="container-page py-12 lg:py-16">
        <TopperTabs toppers={toppers} />

        <div className="mt-12 rounded-2xl border border-maroon-900/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-[22px] text-maroon-800">How we report results</h2>
          <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-ink/60">
            The school publishes the results of its own candidates only, in the order declared by CBSE. Percentages are
            shown exactly as printed on the board&apos;s mark statement. For verification of any result, please contact
            the school office with the candidate&apos;s roll number.
          </p>
        </div>
      </div>
    </>
  );
}
