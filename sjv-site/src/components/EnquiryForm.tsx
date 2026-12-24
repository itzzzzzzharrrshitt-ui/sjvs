'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { configured, db } from '@/lib/firebase/client';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      className: String(data.get('className') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };

    if (!payload.name || !payload.phone || !payload.message) {
      setStatus('error');
      setError('Please fill in your name, phone number and message.');
      return;
    }

    setStatus('sending');
    setError('');

    try {
      const instance = db();
      if (!configured || !instance) {
        // Preview mode — nothing is stored until Firebase is connected.
        await new Promise((resolve) => setTimeout(resolve, 500));
        setStatus('sent');
        form.reset();
        return;
      }
      await addDoc(collection(instance, 'enquiries'), {
        ...payload,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
      setError('Could not send your message. Please call the school office instead.');
    }
  }

  if (status === 'sent') {
    return (
      <div className="card flex flex-col items-center gap-3 p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-maroon-600" />
        <h3 className="text-xl text-maroon-700">Message received</h3>
        <p className="max-w-sm text-sm text-ink/60">
          Thank you for writing to us. The school office will get back to you within two working days. For urgent
          matters, please call +91 87198 57471.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-outline mt-2">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" name="name" placeholder="e.g. Anil Sharma" required />
        <Field label="Phone number" name="phone" type="tel" placeholder="10-digit mobile number" required />
        <Field label="Email (optional)" name="email" type="email" placeholder="you@example.com" />
        <div>
          <label htmlFor="className" className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wider text-ink/55">
            Enquiry about
          </label>
          <select
            id="className"
            name="className"
            className="w-full rounded-xl border border-maroon-900/15 bg-white px-3.5 py-2.5 text-sm text-ink/80 outline-none transition focus:border-maroon-500"
            defaultValue="Admission"
          >
            <option>Admission</option>
            <option>Fees</option>
            <option>Transfer certificate</option>
            <option>Transport</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wider text-ink/55">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="How can we help you?"
          className="w-full resize-none rounded-xl border border-maroon-900/15 bg-white px-3.5 py-3 text-sm text-ink/80 outline-none transition focus:border-maroon-500"
        />
      </div>

      {status === 'error' && <p className="mt-3 text-[13px] font-medium text-maroon-600">{error}</p>}

      <button type="submit" disabled={status === 'sending'} className="btn-primary mt-5 w-full disabled:opacity-60">
        {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className="mt-3 text-center text-[11.5px] text-ink/40">
        We use your details only to reply to this enquiry.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wider text-ink/55">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-maroon-900/15 bg-white px-3.5 py-2.5 text-sm text-ink/80 outline-none transition focus:border-maroon-500"
      />
    </div>
  );
}
