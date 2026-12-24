/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'firebasestorage.googleapis.com' },
      { protocol: 'https', hostname: 'storage.googleapis.com' },
    ],
  },

  /**
   * Preserve SEO from the old site: every legacy URL 301-redirects to its new home.
   * Add a rule here whenever an old page is retired.
   */
  async redirects() {
    return [
      { source: '/about/about_the_school', destination: '/about', permanent: true },
      { source: '/about/about_the_school_history', destination: '/about/history', permanent: true },
      { source: '/about/about_our_vision', destination: '/about/vision-mission', permanent: true },
      { source: '/about/about_objectives', destination: '/about/vision-mission', permanent: true },
      { source: '/about/about_special_features', destination: '/about/facilities', permanent: true },
      { source: '/about/about_pledge', destination: '/about/vision-mission', permanent: true },
      { source: '/about/about_norms_of_discipline', destination: '/about', permanent: true },
      { source: '/about/about_parent_teacher_relationship', destination: '/about', permanent: true },
      { source: '/about/about_career', destination: '/contact', permanent: true },
      { source: '/principal/message', destination: '/principal-message', permanent: true },
      { source: '/achievement', destination: '/achievements', permanent: true },
      { source: '/achievement/toppers', destination: '/achievements/toppers', permanent: true },
      { source: '/achievement/full-attendance-holder', destination: '/achievements', permanent: true },
      { source: '/achievement/scholar-badeg-holder', destination: '/achievements', permanent: true },
      { source: '/gallery/photo-gallery/:id', destination: '/gallery', permanent: true },
      { source: '/gallery/video-gallery', destination: '/gallery', permanent: true },
      { source: '/cbsemandatory/cbsempd.pdf', destination: '/mandatory-disclosure', permanent: true },
      { source: '/home', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
