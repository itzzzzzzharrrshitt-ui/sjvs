import type { SiteSettings } from './types';

/**
 * Fallback settings used before Firestore is connected (and as the
 * source for the seed script). Real values live in the `settings` collection.
 */
export const defaultSettings: SiteSettings = {
  schoolName: 'St. John Vianney School',
  shortName: 'SJV Gwalior',
  motto: 'Learn to Love & Serve',
  tagline: 'as the root and foundation of life',
  established: '2003',
  affiliationNo: '1030452',
  affiliationType: 'C.B.S.E. affiliated · Christian minority institution',
  address: 'St. John Vianney School, Purani Chawani, Gwalior, Madhya Pradesh – 474001',
  phones: ['+91 87198 57471', '+91 89829 46771'],
  email: 'sjvgwl@gmail.com',
  mapEmbedUrl:
    'https://www.google.com/maps?q=St+John+Vianney+School+Purani+Chawani+Gwalior&output=embed',
  mapLink: 'https://maps.google.com/?q=St+John+Vianney+School+Purani+Chawani+Gwalior',
  schoolTiming: 'Monday – Saturday · 8:00 am to 2:00 pm',
  officeTiming: 'Monday – Saturday · 9:00 am to 1:00 pm',
  feePaymentUrl:
    'https://paydirect.eduqfix.com/app/8+0CCq5k2O+3UqQ8kizc5Rf8ZIPhczG9XSt9ilzfvAZIXcnZugXtVZDlbwrewi3r/7125',
  tcVerificationUrl: 'https://eduwhiz.in/tc-view/3',
  mandatoryDisclosureUrl: '/mandatory-disclosure',
  appUrl: '#',
  youtubeProfileUrl: 'https://youtu.be/U9jtTyQsYp8',
  admissionsOpen: true,
  admissionNote: 'Admissions for the 2027–28 session are open for Nursery to Class IX.',
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    youtube: 'https://www.youtube.com/',
  },
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'About the School', href: '/about' },
      { label: 'Our Vision & Mission', href: '/about/vision-mission' },
      { label: 'School History', href: '/about/history' },
      { label: 'Management', href: '/about/management' },
      { label: 'Facilities', href: '/about/facilities' },
    ],
  },
  { label: "Principal's Message", href: '/principal-message' },
  { label: 'Notices', href: '/announcements' },
  {
    label: 'Academics',
    href: '/achievements',
    children: [
      { label: 'Achievements', href: '/achievements' },
      { label: 'Toppers', href: '/achievements/toppers' },
      { label: 'Mandatory Disclosure', href: '/mandatory-disclosure' },
    ],
  },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Contact', href: '/contact' },
];

export const quickLinks = [
  { label: 'Pay Fees Online', href: defaultSettings.feePaymentUrl, external: true, icon: 'wallet' },
  { label: 'Verify TC', href: defaultSettings.tcVerificationUrl, external: true, icon: 'file-check' },
  { label: 'Mandatory Disclosure', href: '/mandatory-disclosure', external: false, icon: 'scroll' },
  { label: 'Admissions 2027–28', href: '/admissions', external: false, icon: 'user-plus' },
  { label: 'Notices & Circulars', href: '/announcements', external: false, icon: 'megaphone' },
  { label: 'Photo Gallery', href: '/gallery', external: false, icon: 'image' },
] as const;
