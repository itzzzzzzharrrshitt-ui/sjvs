export type FieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'date'
  | 'select'
  | 'boolean'
  | 'image'
  | 'photos';

export type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  placeholder?: string;
  help?: string;
  /** 2 = full width inside the form grid */
  span?: 1 | 2;
  defaultValue?: unknown;
};

export type ColumnDef = {
  name: string;
  label: string;
  type?: 'text' | 'date' | 'boolean' | 'number' | 'image';
};

export type CrudConfig = {
  collection: 'announcements' | 'albums' | 'toppers' | 'achievements' | 'enquiries';
  title: string;
  singular: string;
  description: string;
  fields: FieldDef[];
  columns: ColumnDef[];
  defaults?: Record<string, unknown>;
};
