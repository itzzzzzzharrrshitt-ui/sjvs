'use client';

import { AdminCollection } from '@/components/admin/AdminCollection';
import type { CrudConfig } from '@/components/admin/types';

const config: CrudConfig = {
  collection: 'albums',
  title: 'Gallery albums',
  singular: 'Album',
  description:
    'Create an album for each event, upload photographs with captions, and publish it to the gallery page.',
  defaults: { published: true, eventDate: new Date().toISOString().slice(0, 10), photos: [], videoCount: 0 },
  fields: [
    { name: 'title', label: 'Album title', type: 'text', required: true, span: 2 },
    { name: 'slug', label: 'URL slug', type: 'text', required: true, help: 'Lowercase, hyphens only — e.g. annual-day-2027' },
    { name: 'category', label: 'Category', type: 'select', options: ['Celebrations', 'Competitions', 'Academics', 'Culture', 'Sports', 'Excursions'] },
    { name: 'eventDate', label: 'Event date', type: 'date', required: true },
    { name: 'videoCount', label: 'Video count', type: 'number' },
    { name: 'description', label: 'Description', type: 'textarea', placeholder: 'One or two lines about the event.' },
    { name: 'cover', label: 'Cover image', type: 'image', help: 'Used on the gallery grid. If left blank, the first photo is used.' },
    { name: 'photos', label: 'Photographs', type: 'photos', help: 'Add photos by URL or upload them directly to Firebase Storage.' },
    { name: 'published', label: 'Visible on website', type: 'boolean' },
  ],
  columns: [
    { name: 'cover', label: 'Cover', type: 'image' },
    { name: 'title', label: 'Album' },
    { name: 'photos', label: 'Photos' },
    { name: 'eventDate', label: 'Date', type: 'date' },
  ],
};

export default function AdminGalleryPage() {
  return <AdminCollection config={config} />;
}
