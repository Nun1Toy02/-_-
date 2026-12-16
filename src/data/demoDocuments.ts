import type { DemoDocument } from '@/types/document';

export const demoDocuments: DemoDocument[] = [
  {
    id: 'id-card',
    title: 'Идентификационная карта',
    shortTitle: 'ID-карта',
    subtitle: 'Тестовое удостоверение личности',
    status: 'ТЕСТОВЫЙ ДОКУМЕНТ',
    accent: 'cyan',
    pages: [
      {
        pageNumber: 1,
        title: 'Лицевая сторона',
        kind: 'identity',
        fields: [],
      },
      {
        pageNumber: 2,
        title: 'Оборотная сторона',
        kind: 'identity',
        fields: [],
      },
    ],
  },
  {
    id: 'driver-license',
    title: 'Водительское удостоверение',
    shortTitle: 'Водительское удостоверение',
    subtitle: 'Тестовое право управления',
    status: 'ТЕСТОВЫЙ ДОКУМЕНТ',
    accent: 'green',
    pages: [
      {
        pageNumber: 1,
        title: 'Данные владельца',
        kind: 'license',
        fields: [],
      },
      {
        pageNumber: 2,
        title: 'Категории',
        kind: 'license',
        fields: [],
      },
    ],
  },
  {
    id: 'vehicle-registration',
    title: 'Свидетельство о регистрации ТС',
    shortTitle: 'Регистрация ТС',
    subtitle: 'Тестовый транспортный документ',
    status: 'ТЕСТОВЫЙ ДОКУМЕНТ',
    accent: 'warning',
    pages: [
      {
        pageNumber: 1,
        title: 'Транспорт',
        kind: 'vehicle',
        fields: [],
      },
    ],
  },
  {
    id: 'pension-card',
    title: 'Пенсионное удостоверение',
    shortTitle: 'Пенсионное удостоверение',
    subtitle: 'Тестовая социальная карточка',
    status: 'ТЕСТОВЫЙ ДОКУМЕНТ',
    accent: 'primary',
    pages: [
      {
        pageNumber: 1,
        title: 'Данные документа',
        kind: 'pension',
        fields: [],
      },
    ],
  },
];

export const getDemoDocument = (id: string) =>
  demoDocuments.find((document) => document.id === id);
