'use client';

import { AdminCollection } from '@/components/admin/AdminCollection';
import type { CrudConfig } from '@/components/admin/types';

const config: CrudConfig = {
  collection: 'toppers',
  title: 'Toppers',
  singular: 'Topper',
  description:
    'Class X and Class XII board examination toppers. Add each student with their percentage and stream.',
  defaults: { className: 'X', year: '2025–26' },
  fields: [
    { name: 'name', label: 'Student name', type: 'text', required: true },
    { name: 'className', label: 'Class', type: 'select', options: ['X', 'XII'], required: true },
    { name: 'percentage', label: 'Percentage', type: 'number', required: true },
    { name: 'stream', label: 'Stream (Class XII)', type: 'select', options: ['', 'Science', 'Commerce', 'Humanities'] },
    { name: 'year', label: 'Academic year', type: 'text', required: true, placeholder: '2025–26' },
    { name: 'photo', label: 'Photograph', type: 'image', help: 'Optional — a monogram is shown until a photo is added.' },
  ],
  columns: [
    { name: 'photo', label: '', type: 'image' },
    { name: 'name', label: 'Student' },
    { name: 'className', label: 'Class' },
    { name: 'percentage', label: '%' },
    { name: 'year', label: 'Year' },
  ],
};

export default function AdminToppersPage() {
  return <AdminCollection config={config} />;
}
