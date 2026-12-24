'use client';

import { AdminCollection } from '@/components/admin/AdminCollection';
import type { CrudConfig } from '@/components/admin/types';

const config: CrudConfig = {
  collection: 'announcements',
  title: 'Announcements',
  singular: 'Announcement',
  description:
    'Notices, circulars and holiday announcements. Drafts stay hidden from the website until you mark them live.',
  defaults: { published: true, pinned: false, date: new Date().toISOString().slice(0, 10), author: "Principal's Office" },
  fields: [
    { name: 'title', label: 'Title', type: 'text', required: true, span: 2, placeholder: 'e.g. Winter Break — school reopens 2 January' },
    { name: 'date', label: 'Date', type: 'date', required: true },
    { name: 'author', label: 'Issued by', type: 'text', placeholder: 'Principal\'s Office' },
    { name: 'body', label: 'Notice text', type: 'textarea', required: true, placeholder: 'Write the full notice here. Line breaks are preserved.' },
    { name: 'linkLabel', label: 'Link label (optional)', type: 'text', placeholder: 'Download the school app' },
    { name: 'linkUrl', label: 'Link URL (optional)', type: 'text', placeholder: 'https://… or /admissions' },
    { name: 'attachmentUrl', label: 'Attachment URL (optional)', type: 'text', placeholder: 'PDF link' },
    { name: 'pinned', label: 'Pin to top', type: 'boolean', help: 'Pinned notices appear first on the home page.' },
    { name: 'published', label: 'Visible on website', type: 'boolean' },
  ],
  columns: [
    { name: 'title', label: 'Title' },
    { name: 'date', label: 'Date', type: 'date' },
    { name: 'author', label: 'Issued by' },
  ],
};

export default function AdminAnnouncementsPage() {
  return <AdminCollection config={config} />;
}
