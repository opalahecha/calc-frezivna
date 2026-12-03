import type { SelectionItem } from './types';

export interface Tariff {
  id: string;
  title: string;
  description: string;
  priceUsd: number;
  term: string;
  support: string;
  featured?: boolean;
  contents: readonly string[];
}

export const tariffs: readonly Tariff[] = [
  {
    id: 'start',
    title: 'Старт',
    description: 'Перший онлайн-продукт, потрібен мінімальний запуск',
    priceUsd: 3000,
    term: 'до 2 місяців',
    support: '14 днів',
    contents: [
      'Аудит: аналіз ЦА, лід-магніт, воронка',
      'Упаковка продукту: програма, структура модулів, план уроків, тарифи',
      'Налаштування школи на платформі: до 2 курсів по 5 модулів',
      'Лендинг',
      'Налаштування та інтеграція онлайн-оплат',
      'Аналітика: GA4, Google Ads, Search Console, Tag Manager',
      'Тестова покупка й запуск',
      'Інструкція: як самій керувати школою',
      'Супровід 14 днів після запуску',
    ],
  },
  {
    id: 'standard',
    title: 'Стандарт',
    description: 'Кілька продуктів і своя спільнота',
    priceUsd: 3900,
    term: '2–3 місяці',
    support: '1 місяць',
    featured: true,
    contents: [
      'Усе зі Старту',
      'Налаштування школи: до 4 курсів',
      'Сайт до 10 сторінок на готовому шаблоні',
      'CRM-інтеграція',
      'Закритий Telegram-клуб або канал за підпискою',
      'SEO-оптимізація',
      'Логотип, шрифти й кольори',
      'Супровід 1 місяць після запуску',
    ],
  },
  {
    id: 'maximum',
    title: 'Максимум',
    description: 'Повноцінна школа з власним стилем і супроводом',
    priceUsd: 5200,
    term: 'від 3 місяців',
    support: '1 місяць',
    contents: [
      'Усе зі Стандарту',
      'Налаштування школи: до 6 курсів',
      'Сайт з унікальним дизайном під твій бренд',
      'Дизайн шаблонів',
      'Супровід 1 місяць після запуску',
    ],
  },
];

export const getTariffSelectionItem = (tariff: Tariff): SelectionItem => ({
  id: 'tariff-' + tariff.id,
  title: 'Онлайн-школа під ключ: ' + tariff.title,
  kind: 'tariff',
  price: { kind: 'from', amount: tariff.priceUsd, currency: 'USD' },
});
