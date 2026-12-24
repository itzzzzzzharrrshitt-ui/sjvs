'use client';

import { useEffect, useState } from 'react';
import { Loader2, RotateCcw, Save } from 'lucide-react';
import { listDocs, setDocById } from '@/lib/data/admin';
import type { SiteSettings } from '@/lib/types';

type Form = SiteSettings & { phonesText?: string };

const sections: { title: string; note?: string; fields: { key: keyof SiteSettings; label: string; type?: 'text' | 'textarea' | 'boolean'; help?: string }[] }[] = [
  {
    title: 'School identity',
    fields: [
      { key: 'schoolName', label: 'School name' },
      { key: 'shortName', label: 'Short name' },
      { key: 'motto', label: 'Motto' },
      { key: 'tagline', label: 'Tagline' },
      { key: 'established', label: 'Year established' },
      { key: 'affiliationNo', label: 'CBSE affiliation no.' },
      { key: 'affiliationType', label: 'Affiliation line', help: 'Shown under the crest, e.g. “C.B.S.E. affiliated · Christian minority institution”.' },
    ],
  },
  {
    title: 'Contact',
    fields: [
      { key: 'address', label: 'Full address', type: 'textarea' },
      { key: 'email', label: 'Email' },
      { key: 'schoolTiming', label: 'School timing' },
      { key: 'officeTiming', label: 'Office timing' },
      { key: 'mapLink', label: 'Google Maps link' },
      { key: 'mapEmbedUrl', label: 'Google Maps embed URL' },
    ],
  },
  {
    title: 'Links & portals',
    fields: [
      { key: 'feePaymentUrl', label: 'Fee payment URL' },
      { key: 'tcVerificationUrl', label: 'TC verification URL' },
      { key: 'mandatoryDisclosureUrl', label: 'Mandatory disclosure PDF' },
      { key: 'appUrl', label: 'School app link' },
      { key: 'youtubeProfileUrl', label: 'YouTube profile film' },
    ],
  },
  {
    title: 'Admissions banner',
    fields: [
      { key: 'admissionsOpen', label: 'Show “admissions open”', type: 'boolean' },
      { key: 'admissionNote', label: 'Admission note', type: 'textarea', help: 'Appears on the home page call-out and admissions page.' },
    ],
  },
];

export default function AdminSettingsPage() {
  const [form, setForm] = useState<Form | null>(null);
  const [original, setOriginal] = useState<Form | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const rows = await listDocs('settings');
        if (rows.length) {
          const { id: _id, ...rest } = rows[0];
          const settings = rest as unknown as SiteSettings;
          setForm({ ...settings, phonesText: (settings.phones ?? []).join(', ') });
          setOriginal({ ...settings, phonesText: (settings.phones ?? []).join(', ') });
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  async function save() {
    if (!form) return;
    setSaving(true);
    setMessage('');
    try {
      const { phonesText, ...rest } = form;
      const payload = {
        ...rest,
        phones: String(phonesText ?? '')
          .split(',')
          .map((phone) => phone.trim())
          .filter(Boolean),
      };
      await setDocById('settings', 'site', payload as unknown as Record<string, unknown>);
      setOriginal(form);
      setMessage('Settings saved. The website will refresh within a minute.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not save settings.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-24 text-[13px] text-ink/45">
        <Loader2 className="h-4 w-4 animate-spin" /> Loading settings…
      </div>
    );
  }

  if (!form) {
    return (
      <div className="rounded-2xl border border-maroon-900/10 bg-white p-8 text-center">
        <p className="font-display text-[17px] text-maroon-800">Settings are stored in Firebase</p>
        <p className="mx-auto mt-1.5 max-w-md text-[13px] text-ink/55">
          Connect Firebase and publish the site once — the settings document is created automatically, and this form
          becomes editable.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[24px] text-maroon-800">Site settings</h1>
          <p className="mt-1 max-w-xl text-[13px] text-ink/55">
            Contact details, payment links and admission banners used across the website.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => original && setForm(original)}
            className="btn-outline text-[12.5px]"
            disabled={saving}
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button type="button" onClick={save} disabled={saving} className="btn-primary text-[13px] disabled:opacity-60">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Saving…' : 'Save settings'}
          </button>
        </div>
      </div>

      {message && (
        <p className="mt-4 rounded-xl border border-maroon-600/20 bg-maroon-50 px-4 py-3 text-[12.5px] font-medium text-maroon-700">
          {message}
        </p>
      )}

      <div className="mt-5 space-y-4">
        <section className="rounded-2xl border border-maroon-900/10 bg-white p-5">
          <p className="font-display text-[16px] text-maroon-800">Phone numbers</p>
          <p className="mt-1 text-[11.5px] text-ink/45">Separate multiple numbers with a comma.</p>
          <input
            value={String(form.phonesText ?? '')}
            onChange={(event) => set('phonesText', event.target.value)}
            className="mt-2.5 w-full rounded-xl border border-maroon-900/15 bg-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-maroon-500"
          />
        </section>

        {sections.map((section) => (
          <section key={section.title} className="rounded-2xl border border-maroon-900/10 bg-white p-5">
            <p className="font-display text-[16px] text-maroon-800">{section.title}</p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {section.fields.map((field) => (
                <div key={String(field.key)} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
                  <label
                    htmlFor={String(field.key)}
                    className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wider text-ink/50"
                  >
                    {field.label}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      id={String(field.key)}
                      rows={2}
                      value={String(form[field.key] ?? '')}
                      onChange={(event) => set(field.key, event.target.value as never)}
                      className="w-full rounded-xl border border-maroon-900/15 bg-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-maroon-500"
                    />
                  ) : field.type === 'boolean' ? (
                    <button
                      type="button"
                      onClick={() => set(field.key, !form[field.key] as never)}
                      className={`flex h-[42px] w-full items-center gap-2 rounded-xl border px-3.5 text-[13px] font-medium ${
                        form[field.key]
                          ? 'border-maroon-600/30 bg-maroon-50 text-maroon-700'
                          : 'border-maroon-900/15 bg-white text-ink/50'
                      }`}
                    >
                      <span className={`h-4 w-7 rounded-full ${form[field.key] ? 'bg-maroon-600' : 'bg-ink/20'}`}>
                        <span
                          className={`block h-3.5 w-3.5 translate-y-[1px] rounded-full bg-white transition ${
                            form[field.key] ? 'translate-x-3' : 'translate-x-[1px]'
                          }`}
                        />
                      </span>
                      {form[field.key] ? 'Enabled' : 'Disabled'}
                    </button>
                  ) : (
                    <input
                      id={String(field.key)}
                      value={String(form[field.key] ?? '')}
                      onChange={(event) => set(field.key, event.target.value as never)}
                      className="w-full rounded-xl border border-maroon-900/15 bg-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-maroon-500"
                    />
                  )}
                  {field.help && <p className="mt-1 text-[11px] text-ink/40">{field.help}</p>}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
