/**
 * Collection names shared by the server (preview API) and the browser (admin UI).
 * Kept in its own module with no 'use client' directive so route handlers can
 * import it without pulling in the Firebase browser SDK.
 */
export const collections = [
  'announcements',
  'albums',
  'toppers',
  'achievements',
  'mentors',
  'facilities',
  'testimonials',
  'birthdays',
  'pages',
  'disclosure',
  'enquiries',
  'settings',
] as const;

export type CollectionName = (typeof collections)[number];
