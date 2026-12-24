import type { MetadataRoute } from 'next';
import { seedData } from '@/lib/data/content';

const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.stjohnvianneygwalior.org';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/about/vision-mission',
    '/about/history',
    '/about/management',
    '/about/facilities',
    '/principal-message',
    '/announcements',
    '/achievements',
    '/achievements/toppers',
    '/gallery',
    '/admissions',
    '/mandatory-disclosure',
    '/verify-tc',
    '/contact',
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: (path === '' ? 'daily' : 'weekly') as 'daily' | 'weekly',
    priority: path === '' ? 1 : 0.7,
  }));

  const notices = seedData.announcements.map((notice) => ({
    url: `${base}/announcements/${notice.id}`,
    lastModified: new Date(notice.date),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  const albums = seedData.albums.map((album) => ({
    url: `${base}/gallery/${album.slug}`,
    lastModified: new Date(album.eventDate),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...notices, ...albums];
}
