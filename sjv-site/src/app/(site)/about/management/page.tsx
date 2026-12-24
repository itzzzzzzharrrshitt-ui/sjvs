import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Avatar } from '@/components/ui';
import { getMentors } from '@/lib/data/content';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Management',
  description:
    'The manager, principal, vice principal and chairman who guide St. John Vianney School, Gwalior.',
};

export default async function ManagementPage() {
  const mentors = await getMentors();

  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="Our management"
        subtitle="St. John Vianney School is administered by the Manager under the guidance of the Chairman, with the Principal and Vice Principal leading the academic programme."
        breadcrumb={[{ label: 'About', href: '/about' }, { label: 'Management' }]}
      />

      <div className="container-page py-12 lg:py-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {mentors.map((mentor) => (
            <article key={mentor.id} className="card flex gap-5 p-6 transition hover:shadow-lift">
              <Avatar name={mentor.name} src={mentor.photo} size="lg" />
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-gold-600">{mentor.role}</p>
                <h2 className="mt-1 font-display text-[19px] leading-snug text-maroon-800">{mentor.name}</h2>
                {mentor.message && (
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink/60">&ldquo;{mentor.message}&rdquo;</p>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-maroon-900/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-[22px] text-maroon-800">How the school is governed</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: 'The Management',
                body: 'Owns and administers the school as a Christian minority institution, appoints staff and safeguards the school\u2019s character and finances.',
              },
              {
                title: 'The Principal',
                body: 'Leads the academic programme, examination schedule, staff development and day-to-day discipline, supported by the Vice Principal.',
              },
              {
                title: 'Teachers & Parents',
                body: 'Class teachers carry the pastoral care of each section; the Parent-Teacher Association and regular PTMs keep the home informed.',
              },
            ].map((block) => (
              <div key={block.title}>
                <p className="font-display text-[15.5px] text-maroon-700">{block.title}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/60">{block.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
