/**
 * Minimal Firestore REST reader.
 *
 * Why REST instead of the admin SDK?
 * - No service-account secret in the deployment (the web SDK is already public).
 * - Works inside React Server Components and can be cached by Next.js ISR.
 * - Read access is controlled by firestore.rules, so only published data is exposed.
 *
 * Writes are done from the browser with the Firebase JS SDK (see lib/data/admin.ts).
 */

const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

export const isFirebaseConfigured = Boolean(
  PROJECT_ID && API_KEY && process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
);

export const isDemoMode = !isFirebaseConfigured || process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

const BASE = PROJECT_ID
  ? `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`
  : '';

type FsValue = {
  nullValue?: null;
  booleanValue?: boolean;
  integerValue?: string;
  doubleValue?: number;
  timestampValue?: string;
  stringValue?: string;
  arrayValue?: { values?: FsValue[] };
  mapValue?: { fields?: Record<string, FsValue> };
};

type FsDoc = { name: string; fields?: Record<string, FsValue> };

export function decodeValue(v: FsValue): unknown {
  if (!v) return null;
  if (v.nullValue !== undefined) return null;
  if (v.booleanValue !== undefined) return v.booleanValue;
  if (v.integerValue !== undefined) return Number(v.integerValue);
  if (v.doubleValue !== undefined) return v.doubleValue;
  if (v.stringValue !== undefined) return v.stringValue;
  if (v.timestampValue !== undefined) return v.timestampValue;
  if (v.arrayValue !== undefined) return (v.arrayValue.values ?? []).map(decodeValue);
  if (v.mapValue !== undefined) return decodeFields(v.mapValue.fields ?? {});
  return null;
}

export function decodeFields(fields: Record<string, FsValue>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields)) out[key] = decodeValue(value);
  return out;
}

export function decodeDoc(doc: FsDoc): Record<string, unknown> & { id: string } {
  const id = doc.name.split('/').pop() as string;
  return { ...decodeFields(doc.fields ?? {}), id };
}

export type QueryOptions = {
  orderBy?: string;
  direction?: 'ASCENDING' | 'DESCENDING';
  limit?: number;
  /** field equality filters */
  where?: { field: string; value: string | boolean | number }[];
  /** revalidate seconds, default 60 */
  revalidate?: number;
};

/**
 * Runs a structured query and returns decoded documents.
 * Never throws — returns [] so a page can still render if Firebase is unreachable.
 */
export async function fsQuery<T>(collection: string, options: QueryOptions = {}): Promise<T[]> {
  if (!PROJECT_ID || !API_KEY) return [];

  const { orderBy, direction = 'DESCENDING', limit = 200, where = [], revalidate = 60 } = options;

  const structuredQuery: Record<string, unknown> = {
    from: [{ collectionId: collection }],
  };
  if (where.length) {
    structuredQuery.where = {
      compositeFilter: {
        op: 'AND',
        filters: where.map((w) => ({
          fieldFilter: {
            field: { fieldPath: w.field },
            op: 'EQUAL',
            value:
              typeof w.value === 'boolean'
                ? { booleanValue: w.value }
                : typeof w.value === 'number'
                  ? { integerValue: String(w.value) }
                  : { stringValue: w.value },
          },
        })),
      },
    };
  }
  if (orderBy) {
    structuredQuery.orderBy = [{ field: { fieldPath: orderBy }, direction }];
  }
  structuredQuery.limit = limit;

  try {
    const res = await fetch(`${BASE}:runQuery?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ structuredQuery }),
      next: { revalidate },
    });
    if (!res.ok) {
      console.error(`[firestore] ${collection} query failed: ${res.status} ${await res.text()}`);
      return [];
    }
    const rows = (await res.json()) as { document?: FsDoc }[];
    return rows
      .filter((r) => r.document)
      .map((r) => decodeDoc(r.document as FsDoc)) as unknown as T[];
  } catch (error) {
    console.error(`[firestore] ${collection} unreachable`, error);
    return [];
  }
}

/** Reads a single document by id. */
export async function fsGet<T>(collection: string, id: string): Promise<T | null> {
  if (!PROJECT_ID || !API_KEY) return null;
  try {
    const res = await fetch(`${BASE}/${collection}/${encodeURIComponent(id)}?key=${API_KEY}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return decodeDoc((await res.json()) as FsDoc) as unknown as T;
  } catch {
    return null;
  }
}
