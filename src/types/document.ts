import type { ColorToken } from '@/constants/colors';

export type DemoDocumentId =
  | 'id-card'
  | 'driver-license'
  | 'vehicle-registration'
  | 'pension-card';

export type DocumentField = {
  label: string;
  value: string;
};

export type DocumentPage = {
  pageNumber: number;
  title: string;
  fields: DocumentField[];
  kind: 'identity' | 'license' | 'vehicle' | 'pension';
};

export type DemoDocument = {
  id: DemoDocumentId;
  title: string;
  shortTitle: string;
  subtitle: string;
  status: string;
  accent: ColorToken;
  pages: DocumentPage[];
};
