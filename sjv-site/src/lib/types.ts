/**
 * Shared content types.
 * Every document in Firestore maps 1:1 to one of these interfaces.
 */

export interface Announcement {
  id: string;
  title: string;
  body: string;
  /** ISO date string, e.g. 2026-12-20 */
  date: string;
  pinned?: boolean;
  published?: boolean;
  linkLabel?: string;
  linkUrl?: string;
  attachmentUrl?: string;
  author?: string;
}

export interface Photo {
  url: string;
  caption?: string;
}

export interface Album {
  id: string;
  title: string;
  slug: string;
  description?: string;
  /** ISO date of the event */
  eventDate: string;
  category?: string;
  cover?: string;
  photos: Photo[];
  videoCount?: number;
  published?: boolean;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  photo?: string;
  message?: string;
  order?: number;
}

export interface Topper {
  id: string;
  name: string;
  className: 'X' | 'XII';
  /** e.g. 96.2 */
  percentage: number;
  year: string;
  stream?: string;
  photo?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category?: string;
  imageUrl?: string;
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  /** lucide icon name */
  icon: string;
  image?: string;
  order?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  photo?: string;
}

export interface Birthday {
  id: string;
  name: string;
  className: string;
  /** MM-DD */
  date: string;
  photo?: string;
}

export interface ContentPage {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  /** Paragraphs, rendered in order. Lines starting with "- " become bullets. */
  paragraphs: string[];
  updatedAt?: string;
}

export interface DisclosureRow {
  id: string;
  srNo: number;
  label: string;
  value: string;
  /** Optional PDF / external document */
  url?: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email?: string;
  phone: string;
  className?: string;
  message: string;
  createdAt?: string;
  status?: 'new' | 'read' | 'closed';
}

export interface SiteSettings {
  schoolName: string;
  shortName: string;
  motto: string;
  tagline: string;
  established: string;
  affiliationNo: string;
  affiliationType: string;
  address: string;
  phones: string[];
  email: string;
  mapEmbedUrl: string;
  mapLink: string;
  schoolTiming: string;
  officeTiming: string;
  feePaymentUrl: string;
  tcVerificationUrl: string;
  mandatoryDisclosureUrl: string;
  appUrl: string;
  youtubeProfileUrl: string;
  admissionsOpen: boolean;
  admissionNote: string;
  social: { facebook?: string; instagram?: string; youtube?: string };
}

export interface SeedData {
  settings: SiteSettings;
  announcements: Announcement[];
  mentors: Mentor[];
  toppers: Topper[];
  achievements: Achievement[];
  facilities: Facility[];
  albums: Album[];
  testimonials: Testimonial[];
  birthdays: Birthday[];
  pages: ContentPage[];
  disclosure: DisclosureRow[];
}
