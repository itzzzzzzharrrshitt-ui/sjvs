'use client';

import { useState } from 'react';
import { ImagePlus, Loader2, Plus, Trash2, Upload, X } from 'lucide-react';
import { createDoc, updateDocById, uploadImage, type AdminDoc } from '@/lib/data/admin';
import type { CrudConfig, FieldDef } from './types';

type Photo = { url: string; caption?: string };

export function RecordForm({
  config,
  initial,
  onClose,
  onSaved,
}: {
  config: CrudConfig;
  initial: AdminDoc | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<Record<string, unknown>>(() => {
    const base: Record<string, unknown> = { ...config.defaults };
    for (const field of config.fields) {
      if (field.defaultValue !== undefined) base[field.name] = field.defaultValue;
    }
    if (initial) for (const key of Object.keys(initial)) base[key] = initial[key];
    return base;
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function set(name: string, value: unknown) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError('');

    for (const field of config.fields) {
      if (field.required && !String(form[field.name] ?? '').trim()) {
        setError(`${field.label} is required.`);
        return;
      }
    }

    // strip admin-only fields before writing
    const payload: Record<string, unknown> = {};
    for (const field of config.fields) payload[field.name] = form[field.name] ?? null;

    setSaving(true);
    try {
      if (initial?.id) await updateDocById(config.collection, initial.id, payload);
      else await createDoc(config.collection, payload);
      onSaved();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/40 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="flex h-full w-full max-w-2xl flex-col bg-cream shadow-2xl">
        <div className="flex items-center justify-between border-b border-maroon-900/10 bg-white px-6 py-4">
          <div>
            <p className="font-display text-[17px] text-maroon-800">
              {initial ? `Edit ${config.singular.toLowerCase()}` : `New ${config.singular.toLowerCase()}`}
            </p>
            <p className="text-[12px] text-ink/45">{config.title}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full p-2 text-ink/50 hover:bg-maroon-50" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {config.fields.map((field) => (
              <div key={field.name} className={field.span === 2 || field.type === 'textarea' || field.type === 'photos' ? 'sm:col-span-2' : ''}>
                <FieldInput field={field} value={form[field.name]} onChange={(value) => set(field.name, value)} />
              </div>
            ))}
          </div>

          {error && (
            <p className="mt-4 rounded-xl border border-maroon-600/25 bg-maroon-50 px-4 py-3 text-[13px] font-medium text-maroon-700">
              {error}
            </p>
          )}
        </form>

        <div className="flex items-center justify-between gap-3 border-t border-maroon-900/10 bg-white px-6 py-4">
          <p className="text-[11.5px] text-ink/40">Fields marked * are required.</p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="btn-outline text-[13px]">
              Cancel
            </button>
            <button type="button" onClick={handleSubmit} disabled={saving} className="btn-primary text-[13px] disabled:opacity-60">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {initial ? 'Save changes' : `Publish ${config.singular.toLowerCase()}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: unknown;
  onChange: (value: unknown) => void;
}) {
  const label = (
    <label htmlFor={field.name} className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wider text-ink/50">
      {field.label}
      {field.required && <span className="text-maroon-600"> *</span>}
    </label>
  );

  const inputClass =
    'w-full rounded-xl border border-maroon-900/15 bg-white px-3.5 py-2.5 text-[13.5px] text-ink/80 outline-none transition focus:border-maroon-500';

  if (field.type === 'textarea') {
    return (
      <div>
        {label}
        <textarea
          id={field.name}
          rows={5}
          value={String(value ?? '')}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.placeholder}
          className={`${inputClass} resize-y`}
        />
        {field.help && <p className="mt-1 text-[11px] text-ink/40">{field.help}</p>}
      </div>
    );
  }

  if (field.type === 'select') {
    return (
      <div>
        {label}
        <select
          id={field.name}
          value={String(value ?? field.options?.[0] ?? '')}
          onChange={(event) => onChange(event.target.value)}
          className={inputClass}
        >
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {field.help && <p className="mt-1 text-[11px] text-ink/40">{field.help}</p>}
      </div>
    );
  }

  if (field.type === 'boolean') {
    return (
      <div>
        {label}
        <button
          type="button"
          onClick={() => onChange(!value)}
          className={`flex h-[42px] w-full items-center gap-2 rounded-xl border px-3.5 text-[13px] font-medium transition ${
            value
              ? 'border-maroon-600/30 bg-maroon-50 text-maroon-700'
              : 'border-maroon-900/15 bg-white text-ink/50'
          }`}
        >
          <span className={`h-4 w-7 rounded-full transition ${value ? 'bg-maroon-600' : 'bg-ink/20'}`}>
            <span className={`block h-3.5 w-3.5 translate-y-[1px] rounded-full bg-white transition ${value ? 'translate-x-3' : 'translate-x-[1px]'}`} />
          </span>
          {value ? 'Yes' : 'No'}
        </button>
        {field.help && <p className="mt-1 text-[11px] text-ink/40">{field.help}</p>}
      </div>
    );
  }

  if (field.type === 'image') {
    return (
      <div>
        {label}
        <ImageField value={String(value ?? '')} onChange={onChange} inputClass={inputClass} id={field.name} />
        {field.help && <p className="mt-1 text-[11px] text-ink/40">{field.help}</p>}
      </div>
    );
  }

  if (field.type === 'photos') {
    return (
      <div>
        {label}
        <PhotosField value={Array.isArray(value) ? (value as Photo[]) : []} onChange={onChange} inputClass={inputClass} />
        {field.help && <p className="mt-1 text-[11px] text-ink/40">{field.help}</p>}
      </div>
    );
  }

  return (
    <div>
      {label}
      <input
        id={field.name}
        type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
        step={field.type === 'number' ? '0.1' : undefined}
        value={String(value ?? '')}
        onChange={(event) => onChange(field.type === 'number' ? Number(event.target.value) : event.target.value)}
        placeholder={field.placeholder}
        className={inputClass}
      />
      {field.help && <p className="mt-1 text-[11px] text-ink/40">{field.help}</p>}
    </div>
  );
}

function ImageField({
  value,
  onChange,
  inputClass,
  id,
}: {
  value: string;
  onChange: (value: string) => void;
  inputClass: string;
  id: string;
}) {
  const [uploading, setUploading] = useState(false);

  async function upload(file: File) {
    setUploading(true);
    try {
      const url = await uploadImage(file, 'images');
      onChange(url);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="https://… or upload a file"
        className={inputClass}
      />
      <div className="flex items-center gap-2">
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-maroon-900/15 bg-white px-3 py-1.5 text-[12px] font-medium text-ink/60 hover:bg-maroon-50">
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
          {uploading ? 'Uploading…' : 'Upload image'}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void upload(file);
            }}
          />
        </label>
        {value && (
          <button type="button" onClick={() => onChange('')} className="text-[12px] text-ink/40 hover:text-maroon-600">
            Remove
          </button>
        )}
      </div>
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="h-24 w-24 rounded-lg border border-maroon-900/10 object-cover" />
      )}
    </div>
  );
}

function PhotosField({
  value,
  onChange,
  inputClass,
}: {
  value: Photo[];
  onChange: (value: Photo[]) => void;
  inputClass: string;
}) {
  const [url, setUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [uploading, setUploading] = useState(false);

  function add(photo: Photo) {
    onChange([...value, photo]);
  }

  return (
    <div className="space-y-3 rounded-xl border border-maroon-900/10 bg-white p-3">
      <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
        <input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="Image URL"
          className={inputClass}
        />
        <input
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
          placeholder="Caption"
          className={inputClass}
        />
        <button
          type="button"
          onClick={() => {
            if (!url.trim()) return;
            add({ url: url.trim(), caption: caption.trim() });
            setUrl('');
            setCaption('');
          }}
          className="btn-outline h-[42px] px-3 text-[12.5px]"
        >
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </div>

      <div className="flex items-center gap-2">
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-maroon-900/15 px-3 py-1.5 text-[12px] font-medium text-ink/60 hover:bg-maroon-50">
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ImagePlus className="h-3.5 w-3.5" />}
          {uploading ? 'Uploading…' : 'Upload photos'}
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={async (event) => {
              const files = Array.from(event.target.files ?? []);
              if (!files.length) return;
              setUploading(true);
              try {
                for (const file of files) {
                  const uploaded = await uploadImage(file, 'gallery');
                  add({ url: uploaded, caption: file.name.replace(/\.[^.]+$/, '') });
                }
              } catch (error) {
                alert(error instanceof Error ? error.message : 'Upload failed');
              } finally {
                setUploading(false);
              }
            }}
          />
        </label>
        <span className="text-[11.5px] text-ink/40">{value.length} photo(s)</span>
      </div>

      {value.length > 0 && (
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {value.map((photo, index) => (
            <li key={`${photo.url}-${index}`} className="group relative overflow-hidden rounded-lg border border-maroon-900/10">
              {photo.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo.url} alt={photo.caption ?? ''} className="h-24 w-full object-cover" />
              ) : (
                <div className="flex h-24 items-center justify-center bg-sand text-[11px] text-ink/40">No image</div>
              )}
              <p className="truncate bg-white px-1.5 py-1 text-[10.5px] text-ink/55">{photo.caption || '—'}</p>
              <button
                type="button"
                onClick={() => onChange(value.filter((_, i) => i !== index))}
                className="absolute right-1 top-1 rounded-full bg-white/90 p-1 text-maroon-600 opacity-0 transition group-hover:opacity-100"
                aria-label="Remove photo"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
