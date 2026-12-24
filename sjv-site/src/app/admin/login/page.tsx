'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft, Loader2, LockKeyhole } from 'lucide-react';
import { Crest } from '@/components/Crest';
import { configured } from '@/lib/firebase/client';
import { signIn } from '@/lib/firebase/auth';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError('');
    const result = await signIn(email, password);
    if (result.ok) {
      router.replace('/admin');
      if (!configured) router.refresh();
    } else {
      setError(result.error ?? 'Could not sign in.');
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-maroon-800 p-10 text-cream lg:flex">
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />
        <Link href="/" className="relative flex items-center gap-3">
          <Crest className="h-11 w-11" />
          <div>
            <p className="font-display text-[17px] text-cream">St. John Vianney School</p>
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-gold-200/70">Purani Chawani · Gwalior</p>
          </div>
        </Link>
        <div className="relative max-w-sm">
          <p className="font-display text-[30px] leading-tight text-cream">
            Content manager for the school website
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-cream/60">
            Publish notices, upload photographs, update toppers and achievements, and read the enquiries sent from the
            contact form. Everything you change appears on the public site within a minute.
          </p>
        </div>
        <p className="relative text-[11.5px] text-cream/40">
          Authorised staff only · St. John Vianney School © {new Date().getFullYear()}
        </p>
      </div>

      <div className="flex items-center justify-center bg-cream px-5 py-14">
        <div className="w-full max-w-sm">
          <Link href="/" className="mb-8 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink/45 hover:text-maroon-600">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to website
          </Link>

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-maroon-600 text-cream">
            <LockKeyhole className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-display text-[26px] text-maroon-800">Staff sign in</h1>
          <p className="mt-1.5 text-[13.5px] text-ink/55">
            Use the email address that was added to Firebase Authentication.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-3.5">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wider text-ink/50">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required={configured}
                placeholder="principal@stjohnvianneygwalior.org"
                className="w-full rounded-xl border border-maroon-900/15 bg-white px-3.5 py-2.5 text-[14px] outline-none transition focus:border-maroon-500"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-wider text-ink/50">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required={configured}
                placeholder="••••••••"
                className="w-full rounded-xl border border-maroon-900/15 bg-white px-3.5 py-2.5 text-[14px] outline-none transition focus:border-maroon-500"
              />
            </div>

            {error && <p className="text-[12.5px] font-medium text-maroon-600">{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          {!configured && (
            <div className="mt-5 rounded-xl border border-gold-500/30 bg-gold-50 px-4 py-3 text-[12px] leading-relaxed text-gold-700">
              <strong className="font-semibold">Preview mode.</strong> Firebase is not connected yet, so no real
              credentials are needed — type anything to look around. Connect Firebase to enable real sign-in and saving.
            </div>
          )}

          <p className="mt-6 text-[11.5px] leading-relaxed text-ink/40">
            Forgot the password? An administrator can reset it from Firebase Console → Authentication → Users.
          </p>
        </div>
      </div>
    </div>
  );
}
