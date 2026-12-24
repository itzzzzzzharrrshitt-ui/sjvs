import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { EnquiryForm } from '@/components/EnquiryForm';
import { getSettings } from '@/lib/data/content';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Address, phone numbers, email and office timings of St. John Vianney School, Purani Chawani, Gwalior — plus an online enquiry form.',
};

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the school office"
        subtitle="We answer the phone during office hours and reply to enquiries within two working days."
        breadcrumb={[{ label: 'Contact' }]}
      />

      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_1fr] lg:py-16">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={<MapPin className="h-5 w-5" />} title="Our location">
              {settings.address}
            </InfoCard>
            <InfoCard icon={<Phone className="h-5 w-5" />} title="Phone">
              {settings.phones.map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} className="block hover:text-maroon-700">
                  {phone}
                </a>
              ))}
            </InfoCard>
            <InfoCard icon={<Mail className="h-5 w-5" />} title="Email">
              <a href={`mailto:${settings.email}`} className="hover:text-maroon-700">
                {settings.email}
              </a>
            </InfoCard>
            <InfoCard icon={<Clock className="h-5 w-5" />} title="Office hours">
              {settings.officeTiming}
              <span className="mt-1 block text-[12px] text-ink/40">School: {settings.schoolTiming}</span>
            </InfoCard>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-maroon-900/10 bg-sand/60">
            <svg viewBox="0 0 600 300" className="h-56 w-full" role="img" aria-label="Map of the school location">
              <rect width="600" height="300" fill="#F2EADD" />
              <g stroke="#D9CBB4" strokeWidth="10" fill="none">
                <path d="M-20 90h640" />
                <path d="M-20 210h640" />
                <path d="M120 -20v340" />
                <path d="M420 -20v340" />
              </g>
              <g stroke="#E5DAC6" strokeWidth="4" fill="none">
                <path d="M0 150h600" />
                <path d="M270 0v300" />
              </g>
              <g fill="#E4D7BE">
                <rect x="140" y="105" width="110" height="34" rx="4" />
                <rect x="440" y="105" width="120" height="34" rx="4" />
                <rect x="140" y="225" width="110" height="34" rx="4" />
              </g>
              <circle cx="300" cy="150" r="26" fill="#7C1622" opacity="0.12" />
              <circle cx="300" cy="150" r="8" fill="#7C1622" />
              <text x="300" y="192" textAnchor="middle" fontSize="13" fill="#5F0F1A" fontFamily="Georgia, serif">
                St. John Vianney School
              </text>
            </svg>
            <a
              href={settings.mapLink}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-3 right-3 rounded-full bg-maroon-700 px-4 py-2 text-[12px] font-semibold text-cream shadow-lift hover:bg-maroon-800"
            >
              Get directions
            </a>
          </div>

          <div className="rounded-2xl border border-maroon-900/10 bg-white p-5">
            <p className="font-display text-[16px] text-maroon-800">Useful links</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={settings.feePaymentUrl} target="_blank" rel="noreferrer" className="btn-outline text-[12.5px]">
                Pay fees
              </a>
              <a href={settings.tcVerificationUrl} target="_blank" rel="noreferrer" className="btn-outline text-[12.5px]">
                Verify TC
              </a>
              <a href="/mandatory-disclosure" className="btn-outline text-[12.5px]">
                Mandatory disclosure
              </a>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-display text-[24px] text-maroon-800">Leave a message</h2>
          <p className="mt-1.5 text-[14px] text-ink/60">
            For admission enquiries, please mention the class you are enquiring about.
          </p>
          <div className="mt-5">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </>
  );
}

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="card p-5">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-maroon-50 text-maroon-600">{icon}</span>
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">{title}</p>
      <div className="mt-1 text-[13.5px] leading-relaxed text-ink/70">{children}</div>
    </div>
  );
}
