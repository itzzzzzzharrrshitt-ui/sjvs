/**
 * Read API used by every public page.
 *
 * If Firebase is configured and returns documents, Firestore wins.
 * Otherwise the local JSON in /content/site.json is used — which means the
 * site runs standalone (`npm run dev`) before Firebase exists, and gives a
 * safe fallback on the day a query fails in production.
 */

import rawSeed from '../../../content/site.json';
import type {
  Achievement,
  Album,
  Announcement,
  Birthday,
  ContentPage,
  DisclosureRow,
  Facility,
  Mentor,
  SeedData,
  SiteSettings,
  Testimonial,
  Topper,
} from '../types';
import { isDemoMode, fsGet, fsQuery } from './firestore-rest';

const seed = rawSeed as unknown as SeedData;

export { isDemoMode };

export async function getSettings(): Promise<SiteSettings> {
  const rows = await fsQuery<Partial<SiteSettings> & { id: string }>('settings', { limit: 1, revalidate: 300 });
  if (!rows.length) return seed.settings;
  const { id: _id, ...rest } = rows[0];
  return { ...seed.settings, ...rest };
}

export async function getAnnouncements(includeUnpublished = false): Promise<Announcement[]> {
  const rows = await fsQuery<Announcement>('announcements', {
    orderBy: 'date',
    direction: 'DESCENDING',
    where: includeUnpublished ? [] : [{ field: 'published', value: true }],
  });
  const list = rows.length ? rows : seed.announcements;
  return [...list]
    .filter((a) => includeUnpublished || a.published !== false)
    .sort((a, b) => {
      if (Boolean(b.pinned) !== Boolean(a.pinned)) return Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
      return b.date.localeCompare(a.date);
    });
}

export async function getAnnouncement(id: string): Promise<Announcement | null> {
  const doc = await fsGet<Announcement>('announcements', id);
  if (doc && doc.published !== false) return doc;
  return seed.announcements.find((a) => a.id === id) ?? null;
}

export async function getMentors(): Promise<Mentor[]> {
  const rows = await fsQuery<Mentor>('mentors', { orderBy: 'order', direction: 'ASCENDING' });
  return (rows.length ? rows : seed.mentors).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export async function getFacilities(): Promise<Facility[]> {
  const rows = await fsQuery<Facility>('facilities', { orderBy: 'order', direction: 'ASCENDING' });
  return (rows.length ? rows : seed.facilities).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export async function getToppers(): Promise<Topper[]> {
  const rows = await fsQuery<Topper>('toppers', { orderBy: 'percentage', direction: 'DESCENDING' });
  const list = rows.length ? rows : seed.toppers;
  return [...list].sort((a, b) => b.percentage - a.percentage);
}

export async function getAchievements(limit?: number): Promise<Achievement[]> {
  const rows = await fsQuery<Achievement>('achievements', { orderBy: 'date', direction: 'DESCENDING' });
  const list = [...(rows.length ? rows : seed.achievements)].sort((a, b) => b.date.localeCompare(a.date));
  return typeof limit === 'number' ? list.slice(0, limit) : list;
}

export async function getAlbums(): Promise<Album[]> {
  const rows = await fsQuery<Album>('albums', {
    orderBy: 'eventDate',
    direction: 'DESCENDING',
    where: [{ field: 'published', value: true }],
  });
  const list = rows.length ? rows : seed.albums;
  return [...list]
    .filter((a) => a.published !== false)
    .sort((a, b) => b.eventDate.localeCompare(a.eventDate))
    .map((a) => ({ ...a, photos: a.photos ?? [] }));
}

export async function getAlbum(slug: string): Promise<Album | null> {
  const rows = await fsQuery<Album>('albums', {
    where: [{ field: 'slug', value: slug }],
    limit: 1,
    revalidate: 30,
  });
  if (rows.length && rows[0].published !== false) {
    return { ...rows[0], photos: rows[0].photos ?? [] };
  }
  const local = seed.albums.find((a) => a.slug === slug) ?? null;
  return local ? { ...local, photos: local.photos ?? [] } : null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const rows = await fsQuery<Testimonial>('testimonials', { limit: 20 });
  return rows.length ? rows : seed.testimonials;
}

export async function getBirthdays(): Promise<Birthday[]> {
  const rows = await fsQuery<Birthday>('birthdays', { limit: 100, revalidate: 300 });
  const all = rows.length ? rows : seed.birthdays;
  // IST calendar day
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date()).slice(5);
  return all.filter((b) => b.date === today);
}

export async function getPage(slug: string): Promise<ContentPage | null> {
  const rows = await fsQuery<ContentPage>('pages', { where: [{ field: 'slug', value: slug }], limit: 1 });
  if (rows.length) return rows[0];
  return seed.pages.find((p) => p.slug === slug) ?? null;
}

export async function getDisclosure(): Promise<DisclosureRow[]> {
  const rows = await fsQuery<DisclosureRow>('disclosure', { orderBy: 'srNo', direction: 'ASCENDING' });
  return (rows.length ? rows : seed.disclosure).sort((a, b) => a.srNo - b.srNo);
}

/** Total counts for the home page gallery strip. */
export async function getGalleryStats() {
  const albums = await getAlbums();
  const photos = albums.reduce((sum, a) => sum + (a.photos?.length ?? 0), 0);
  const videos = albums.reduce((sum, a) => sum + (a.videoCount ?? 0), 0);
  return { albums: albums.length, photos, videos };
}

export const seedData = seed;
