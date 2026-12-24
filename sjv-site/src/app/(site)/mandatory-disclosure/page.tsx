import type { Metadata } from 'next';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { getDisclosure, getSettings } from '@/lib/data/content';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Mandatory Public Disclosure',
  description:
    'CBSE mandatory public disclosure for St. John Vianney School, Gwalior — affiliation details, staff, results, fee structure and committee information.',
};

export default async function MandatoryDisclosurePage() {
  const [rows, settings] = await Promise.all([getDisclosure(), getSettings()]);

  return (
    <>
      <PageHero
        eyebrow="CBSE compliance"
        title="Mandatory public disclosure"
        subtitle="Information published in accordance with the CBSE affiliation bye-laws. Values marked “—” are being updated by the school office."
        breadcrumb={[{ label: 'Mandatory Disclosure' }]}
      />

      <div className="container-page py-12 lg:py-16">
        <div className="overflow-hidden rounded-2xl border border-maroon-900/10 bg-white shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-maroon-900/10 bg-cream/60 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <FileText className="h-4 w-4 text-maroon-600" />
              <p className="font-display text-[16px] text-maroon-800">{settings.schoolName} · CBSE {settings.affiliationNo}</p>
            </div>
            <a
              href={settings.mandatoryDisclosureUrl}
              className="btn-outline text-[12.5px]"
              target={settings.mandatoryDisclosureUrl.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
            >
              <Download className="h-3.5 w-3.5" /> Disclosure PDF
            </a>
          </div>

          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-maroon-50/70 text-[11px] uppercase tracking-[0.12em] text-maroon-700">
                <th className="w-14 px-4 py-3 font-semibold">Sr.</th>
                <th className="px-4 py-3 font-semibold">Particulars</th>
                <th className="px-4 py-3 font-semibold">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-maroon-900/8">
              {rows.map((row) => (
                <tr key={row.id} className="align-top transition hover:bg-cream/60">
                  <td className="px-4 py-3.5 text-[12.5px] text-ink/40">{row.srNo}</td>
                  <td className="px-4 py-3.5 text-[13.5px] font-medium text-ink/75">{row.label}</td>
                  <td className="px-4 py-3.5 text-[13.5px] text-ink/65">
                    {row.url ? (
                      <a
                        href={row.url}
                        target={row.url.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-maroon-600 hover:text-maroon-700"
                      >
                        {row.value} <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      row.value
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-[12.5px] leading-relaxed text-ink/45">
          This page is maintained by the school office. To report an error or request a correction, write to{' '}
          <a href={`mailto:${settings.email}`} className="font-medium text-maroon-600">
            {settings.email}
          </a>
          .
        </p>
      </div>
    </>
  );
}
