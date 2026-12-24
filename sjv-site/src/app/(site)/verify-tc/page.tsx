import type { Metadata } from 'next';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { getSettings } from '@/lib/data/content';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Transfer Certificate Verification',
  description:
    'Verify a transfer certificate issued by St. John Vianney School, Gwalior using the school\u2019s online TC verification service.',
};

export default async function VerifyTcPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero
        eyebrow="Records"
        title="Transfer certificate verification"
        subtitle="Employers and institutions can verify a TC issued by the school using its unique number."
        breadcrumb={[{ label: 'Verify TC' }]}
      />
      <div className="container-page py-12 lg:py-16">
        <div className="card max-w-2xl p-7 sm:p-9">
          <ShieldCheck className="h-8 w-8 text-maroon-600" />
          <h2 className="mt-4 font-display text-[22px] text-maroon-800">Before you begin</h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-ink/65">
            Keep the TC number and the student&apos;s date of birth ready. Verification is served by the school&apos;s
            records partner; the page opens in a new tab.
          </p>
          <a href={settings.tcVerificationUrl} target="_blank" rel="noreferrer" className="btn-primary mt-6">
            Open TC verification <ExternalLink className="h-4 w-4" />
          </a>
          <p className="mt-6 border-t border-maroon-900/10 pt-4 text-[12.5px] leading-relaxed text-ink/45">
            If a certificate cannot be verified online, please write to{' '}
            <a href={`mailto:${settings.email}`} className="font-medium text-maroon-600">
              {settings.email}
            </a>{' '}
            with a scanned copy, or call the school office on {settings.phones[0]}.
          </p>
        </div>
      </div>
    </>
  );
}
