'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExternalLink, Loader2, Pencil, Plus, RefreshCw, Search, Trash2 } from 'lucide-react';
import { deleteDocById, listDocs, updateDocById, type AdminDoc } from '@/lib/data/admin';
import { formatDate } from '@/lib/format';
import { RecordForm } from './RecordForm';
import type { CrudConfig } from './types';

export function AdminCollection({ config }: { config: CrudConfig }) {
  const [rows, setRows] = useState<AdminDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<AdminDoc | null | undefined>(undefined);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setRows(await listDocs(config.collection));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load records.');
    } finally {
      setLoading(false);
    }
  }, [config.collection]);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    if (!query.trim()) return rows;
    const needle = query.toLowerCase();
    return rows.filter((row) =>
      Object.values(row).some((value) => String(value ?? '').toLowerCase().includes(needle)),
    );
  }, [rows, query]);

  async function togglePublish(row: AdminDoc) {
    if (!('published' in row)) return;
    try {
      await updateDocById(config.collection, row.id, { published: !row.published });
      await load();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Could not update');
    }
  }

  async function remove(row: AdminDoc) {
    const label = String(row.title ?? row.name ?? row.id);
    if (!window.confirm(`Delete “${label}”? This cannot be undone.`)) return;
    try {
      await deleteDocById(config.collection, row.id);
      await load();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Could not delete');
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[24px] text-maroon-800">{config.title}</h1>
          <p className="mt-1 max-w-xl text-[13px] text-ink/55">{config.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={load} className="btn-ghost text-[12.5px]" aria-label="Refresh">
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button type="button" onClick={() => setEditing(null)} className="btn-primary text-[13px]">
            <Plus className="h-4 w-4" /> New {config.singular.toLowerCase()}
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${config.title.toLowerCase()}…`}
            className="w-full rounded-full border border-maroon-900/15 bg-white py-2.5 pl-10 pr-4 text-[13px] outline-none focus:border-maroon-500"
          />
        </div>
        <span className="text-[12px] text-ink/40">{filtered.length} record(s)</span>
      </div>

      {error && (
        <p className="mt-4 rounded-xl border border-maroon-600/25 bg-maroon-50 px-4 py-3 text-[13px] text-maroon-700">{error}</p>
      )}

      <div className="mt-4 overflow-hidden rounded-2xl border border-maroon-900/10 bg-white">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-[13px] text-ink/45">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading…
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-[17px] text-maroon-800">Nothing here yet</p>
            <p className="mt-1 text-[13px] text-ink/50">Create your first {config.singular.toLowerCase()} to see it here.</p>
          </div>
        ) : (
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-maroon-900/10 bg-cream/60 text-[10.5px] uppercase tracking-[0.12em] text-ink/45">
                {config.columns.map((column) => (
                  <th key={column.name} className="px-4 py-2.5 font-semibold">
                    {column.label}
                  </th>
                ))}
                <th className="px-4 py-2.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-maroon-900/8">
              {filtered.map((row) => (
                <tr key={row.id} className="align-middle transition hover:bg-cream/50">
                  {config.columns.map((column) => (
                    <td key={column.name} className="px-4 py-3">
                      <Cell row={row} name={column.name} type={column.type} />
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {'published' in row && (
                        <button
                          type="button"
                          onClick={() => togglePublish(row)}
                          className={`mr-1 rounded-full px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider transition ${
                            row.published
                              ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                              : 'bg-ink/5 text-ink/45 hover:bg-ink/10'
                          }`}
                          title="Toggle visibility on the website"
                        >
                          {row.published ? 'Live' : 'Draft'}
                        </button>
                      )}
                      {config.collection === 'albums' && (
                        <Link
                          href={`/gallery/${row.slug}`}
                          target="_blank"
                          className="rounded-lg p-1.5 text-ink/40 hover:bg-maroon-50 hover:text-maroon-600"
                          aria-label="View album"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => setEditing(row)}
                        className="rounded-lg p-1.5 text-ink/40 hover:bg-maroon-50 hover:text-maroon-600"
                        aria-label="Edit"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(row)}
                        className="rounded-lg p-1.5 text-ink/40 hover:bg-maroon-50 hover:text-maroon-600"
                        aria-label="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {editing !== undefined && (
        <RecordForm config={config} initial={editing} onClose={() => setEditing(undefined)} onSaved={load} />
      )}
    </div>
  );
}

function Cell({ row, name, type }: { row: AdminDoc; name: string; type?: string }) {
  const value = row[name];

  if (type === 'image') {
    return typeof value === 'string' && value ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={value} alt="" className="h-9 w-9 rounded-lg object-cover" />
    ) : (
      <span className="text-[11px] text-ink/30">—</span>
    );
  }
  if (type === 'boolean') {
    return (
      <span className={`text-[11.5px] font-semibold ${value ? 'text-emerald-700' : 'text-ink/35'}`}>
        {value ? 'Yes' : 'No'}
      </span>
    );
  }
  if (type === 'date' && typeof value === 'string' && value) {
    return <span className="whitespace-nowrap text-ink/60">{formatDate(value)}</span>;
  }
  if (name === 'name' || name === 'title') {
    return <span className="line-clamp-2 font-medium text-ink/80">{String(value ?? '—')}</span>;
  }
  if (Array.isArray(value)) {
    return <span className="text-ink/50">{value.length} item(s)</span>;
  }
  return <span className="line-clamp-2 text-ink/60">{String(value ?? '—')}</span>;
}
