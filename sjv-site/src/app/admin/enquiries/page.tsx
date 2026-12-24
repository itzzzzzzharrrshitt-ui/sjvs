'use client';

import { useCallback, useEffect, useState } from 'react';
import { Loader2, Mail, Phone, RefreshCw, Trash2 } from 'lucide-react';
import { deleteDocById, listDocs, updateDocById, type AdminDoc } from '@/lib/data/admin';

const statusStyles: Record<string, string> = {
  new: 'bg-gold-400/20 text-gold-700',
  read: 'bg-maroon-50 text-maroon-700',
  closed: 'bg-ink/5 text-ink/45',
};

export default function AdminEnquiriesPage() {
  const [rows, setRows] = useState<AdminDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'new' | 'read' | 'closed'>('all');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setRows(await listDocs('enquiries'));
    } catch {
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function setStatus(row: AdminDoc, status: string) {
    try {
      await updateDocById('enquiries', row.id, { status });
      await load();
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Could not update');
    }
  }

  async function remove(row: AdminDoc) {
    if (!window.confirm('Delete this enquiry?')) return;
    try {
      await deleteDocById('enquiries', row.id);
      await load();
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Could not delete');
    }
  }

  const filtered = filter === 'all' ? rows : rows.filter((row) => (row.status ?? 'new') === filter);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[24px] text-maroon-800">Enquiries</h1>
          <p className="mt-1 max-w-xl text-[13px] text-ink/55">
            Messages submitted through the contact form. Mark them as read once the office has responded.
          </p>
        </div>
        <button type="button" onClick={load} className="btn-outline text-[12.5px]">
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {(['all', 'new', 'read', 'closed'] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold capitalize transition ${
              filter === option
                ? 'bg-maroon-600 text-cream'
                : 'border border-maroon-900/15 text-ink/60 hover:bg-maroon-50'
            }`}
          >
            {option}
            {option !== 'all' && ` (${rows.filter((row) => (row.status ?? 'new') === option).length})`}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-3">
        {loading && (
          <div className="flex items-center justify-center gap-2 rounded-2xl border border-maroon-900/10 bg-white py-16 text-[13px] text-ink/45">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading enquiries…
          </div>
        )}

        {!loading && !filtered.length && (
          <div className="rounded-2xl border border-maroon-900/10 bg-white py-16 text-center">
            <p className="font-display text-[17px] text-maroon-800">No enquiries here</p>
            <p className="mt-1 text-[13px] text-ink/50">
              Messages sent from the contact form will appear in this inbox.
            </p>
          </div>
        )}

        {filtered.map((row) => (
          <article key={row.id} className="rounded-2xl border border-maroon-900/10 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-[16px] text-maroon-800">{String(row.name ?? 'Unknown')}</p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      statusStyles[String(row.status ?? 'new')] ?? statusStyles.new
                    }`}
                  >
                    {String(row.status ?? 'new')}
                  </span>
                  {Boolean(row.className) && (
                    <span className="rounded-full bg-maroon-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-maroon-600">
                      {String(row.className)}
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-ink/50">
                  {Boolean(row.phone) && (
                    <a href={`tel:${String(row.phone)}`} className="inline-flex items-center gap-1.5 hover:text-maroon-600">
                      <Phone className="h-3.5 w-3.5" /> {String(row.phone)}
                    </a>
                  )}
                  {Boolean(row.email) && (
                    <a href={`mailto:${String(row.email)}`} className="inline-flex items-center gap-1.5 hover:text-maroon-600">
                      <Mail className="h-3.5 w-3.5" /> {String(row.email)}
                    </a>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <select
                  value={String(row.status ?? 'new')}
                  onChange={(event) => setStatus(row, event.target.value)}
                  className="rounded-lg border border-maroon-900/15 bg-white px-2.5 py-1.5 text-[12px] text-ink/65 outline-none focus:border-maroon-500"
                  aria-label="Change status"
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="closed">Closed</option>
                </select>
                <button
                  type="button"
                  onClick={() => remove(row)}
                  className="rounded-lg p-2 text-ink/40 hover:bg-maroon-50 hover:text-maroon-600"
                  aria-label="Delete enquiry"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-3 rounded-xl bg-cream/70 px-4 py-3 text-[13px] leading-relaxed text-ink/70">
              {String(row.message ?? '')}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
