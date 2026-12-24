import { NextResponse } from 'next/server';
import { seedData } from '@/lib/data/content';
import { collections, type CollectionName } from '@/lib/data/collections';

/**
 * Read-only preview endpoint used by the admin UI before Firebase is connected.
 * Returns the seed content in the same shape Firestore would return.
 */
export async function GET(request: Request) {
  const name = new URL(request.url).searchParams.get('collection') as CollectionName | null;
  if (!name || !collections.includes(name)) {
    return NextResponse.json({ error: 'Unknown collection' }, { status: 400 });
  }

  if (name === 'settings') {
    return NextResponse.json([{ id: 'site', ...seedData.settings }]);
  }

  const rows = (seedData as unknown as Record<string, unknown>)[name];
  const list = Array.isArray(rows) ? rows : [];
  const withIds = list.map((row, index) => ({
    id: (row as { id?: string }).id ?? `seed-${index}`,
    ...(row as Record<string, unknown>),
  }));
  return NextResponse.json(withIds);
}
