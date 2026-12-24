'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  browserLocalPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { auth, configured } from './client';

export type AuthState = {
  user: User | null;
  loading: boolean;
  /** true when Firebase is not configured — admin runs in read-only preview */
  demo: boolean;
};

/** Subscribes to Firebase Auth state. */
export function useAuthState(): AuthState {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!configured) {
      // Preview mode: Firebase is not connected yet, so treat the visitor as a
      // read-only demo admin. Nothing can be written until Firebase exists.
      setUser({ email: 'preview@demo.local' } as User);
      setLoading(false);
      return;
    }
    const instance = auth();
    if (!instance) {
      setLoading(false);
      return;
    }
    void setPersistence(instance, browserLocalPersistence).catch(() => undefined);
    return onAuthStateChanged(instance, (next) => {
      setUser(next);
      setLoading(false);
    });
  }, []);

  return { user, loading, demo: !configured };
}

export async function signIn(email: string, password: string) {
  if (!configured) {
    return { ok: true as const };
  }
  const instance = auth();
  if (!instance) return { ok: false as const, error: 'Firebase is not configured.' };
  try {
    await signInWithEmailAndPassword(instance, email, password);
    return { ok: true as const };
  } catch (error) {
    const code = (error as { code?: string }).code ?? '';
    const messages: Record<string, string> = {
      'auth/invalid-credential': 'Incorrect email or password.',
      'auth/wrong-password': 'Incorrect email or password.',
      'auth/user-not-found': 'No admin account with that email.',
      'auth/too-many-requests': 'Too many attempts. Please try again in a few minutes.',
      'auth/network-request-failed': 'Network error — check your connection.',
    };
    return { ok: false as const, error: messages[code] ?? 'Could not sign in. Please try again.' };
  }
}

export async function signOutAdmin() {
  if (!configured) return;
  const instance = auth();
  if (instance) await signOut(instance);
}

/** Redirects to /admin/login when the user is not signed in (never in preview mode). */
export function useRequireAuth() {
  const state = useAuthState();
  useEffect(() => {
    if (state.demo || state.loading || state.user) return;
    if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/admin/login')) {
      window.location.replace('/admin/login');
    }
  }, [state.demo, state.loading, state.user]);
  return state;
}

export function useSignOutHandler() {
  return useCallback(async () => {
    await signOutAdmin();
    window.location.href = '/admin/login';
  }, []);
}
