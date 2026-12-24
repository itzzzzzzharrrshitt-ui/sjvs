'use client';

import { AdminCollection } from '@/components/admin/AdminCollection';
import type { CrudConfig } from '@/components/admin/types';

const config: CrudConfig = {
  collection: 'achievements',
  title: 'Achievements',
  singular: 'Achievement',
  description: 'Board results, olympiads, tournaments and cultural wins shown on the achievements page.',
  defaults: { date: new Date().toISOString().slice(0, 10), category: 'Academics' },
  fields: [
    { name: 'title', label: 'Headline', type: 'text', required: true, span: 2 },
    { name: 'date', label: 'Date', type: 'date', required: true },
    { name: 'category', label: 'Category', type: 'select', options: ['Academics', 'Olympiads', 'Sports', 'Culture', 'Service'] },
    { name: 'description', label: 'Details', type: 'textarea', required: true },
    { name: 'imageUrl', label: 'Photograph', type: 'image' },
  ],
  columns: [
    { name: 'imageUrl', label: '', type: 'image' },
    { name: 'title', label: 'Headline' },
    { name: 'category', label: 'Category' },
    { name: 'date', label: 'Date', type: 'date' },
  ],
};

export default function AdminAchievementsPage() {
  return <AdminCollection config={config} />;
}
