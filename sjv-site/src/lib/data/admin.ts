'use client';

/**
 * Admin write layer (browser only).
 * Uses the Firebase JS SDK — Firestore rules restrict writes to authenticated admins.
 * In demo mode (no Firebase config) reads come from /api/preview and writes are blocked.
 */

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, configured, storage } from '../firebase/client';
import type { CollectionName } from './collections';

export { collections, type CollectionName } from './collections';


export type AdminDoc = Record<string, unknown> & { id: string };

export class DemoModeError extends Error {
  constructor() {
    super('Connect Firebase to save changes. This is a read-only preview.');
    this.name = 'DemoModeError';
  }
}

export async function listDocs(name: CollectionName, orderField?: string): Promise<AdminDoc[]> {
  if (!configured) {
    const res = await fetch(`/api/preview?collection=${name}`, { cache: 'no-store' });
    if (!res.ok) return [];
    return (await res.json()) as AdminDoc[];
  }
  const instance = db();
  if (!instance) return [];
  const base = collection(instance, name);
  const snap = await getDocs(orderField ? query(base, orderBy(orderField)) : query(base));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as AdminDoc[];
}

export async function createDoc(name: CollectionName, data: Record<string, unknown>) {
  if (!configured) throw new DemoModeError();
  const instance = db();
  if (!instance) throw new Error('Firebase is not available.');
  const created = await addDoc(collection(instance, name), {
    ...data,
    createdAt: new Date().toISOString(),
  });
  return created.id;
}

export async function updateDocById(name: CollectionName, id: string, data: Record<string, unknown>) {
  if (!configured) throw new DemoModeError();
  const instance = db();
  if (!instance) throw new Error('Firebase is not available.');
  await updateDoc(doc(instance, name, id), { ...data, updatedAt: new Date().toISOString() });
}

export async function deleteDocById(name: CollectionName, id: string) {
  if (!configured) throw new DemoModeError();
  const instance = db();
  if (!instance) throw new Error('Firebase is not available.');
  await deleteDoc(doc(instance, name, id));
}

/** Creates or replaces a document with a fixed id (used for site settings and pages). */
export async function setDocById(name: CollectionName, id: string, data: Record<string, unknown>) {
  if (!configured) throw new DemoModeError();
  const instance = db();
  if (!instance) throw new Error('Firebase is not available.');
  await setDoc(doc(instance, name, id), { ...data, updatedAt: new Date().toISOString() }, { merge: true });
}

/** Uploads to Firebase Storage and returns a public download URL. */
export async function uploadImage(file: File, folder = 'uploads'): Promise<string> {
  if (!configured) throw new DemoModeError();
  const store = storage();
  if (!store) throw new Error('Firebase Storage is not available.');
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
  const path = `${folder}/${Date.now()}-${safeName}`;
  const objectRef = ref(store, path);
  await uploadBytes(objectRef, file, { contentType: file.type });
  return getDownloadURL(objectRef);
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
