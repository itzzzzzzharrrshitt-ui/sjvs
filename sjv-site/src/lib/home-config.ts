import type { SiteSettings } from './types';

export { quickLinks } from './site';

/** Subset of settings the home page needs — keeps components easy to test. */
export type SiteSettingsLike = Pick<
  SiteSettings,
  | 'schoolName'
  | 'motto'
  | 'tagline'
  | 'established'
  | 'affiliationNo'
  | 'admissionsOpen'
  | 'admissionNote'
  | 'mapLink'
  | 'youtubeProfileUrl'
>;
