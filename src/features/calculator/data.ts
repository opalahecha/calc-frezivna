import type { Stage } from './types';

export const stages: Stage[] = [
  {
    id: 'master',
    number: '01',
    title: 'Онлайн-продукт: з чого почати',
    description: 'Обери один варіант, щоб зрозуміти, що, кому і як продавати.',
    groups: [
      {
        id: 'start',
        title: 'Старт',
        hint: 'Обери один варіант',
        selection: 'single',
        products: [
          {
            id: 'express',
            title: 'Експрес-аналіз',
            description:
              'Експертам, у яких ще немає продукту і які не знають, як монетизувати свої знання',
            price: { kind: 'fixed', amount: 3000, currency: 'UAH' },
            contents: [
              'Коротке опитування',
              'Аналіз твоєї сторінки',
              'Короткий аналіз аудиторії',
              'Пропозиції, що можна продавати і в якому форматі',
            ],
            result: 'Розуміння, з чого почати монетизацію',
          },
          {
            id: 'audit',
            title: 'Аудит «Від ідеї до власного онлайн-продукту»',
            description:
              'Експертам у багатьох нішах, які хочуть онлайн-продукт, але не знають, як його упакувати й продавати',
            price: { kind: 'fixed', amount: 250, currency: 'USD' },
            contents: [
              'Бриф',
              'Перший Zoom: уточнюємо запит і цілі',
              'Аналіз цільової аудиторії',
              'Формат і структура продукту',
              'Варіанти тарифів',
              'Лід-магніт',
              'Воронка продажу',
              'Канали й реклама',
              'Рекомендовані інструменти',
              'План у форматі презентації',
              'Фінальний Zoom: презентація потенційних продуктів, проходимо план і вирішуємо наступний крок',
            ],
            result:
              'Готова карта пропозиції: що, кому, за скільки і де продавати',
          },
          {
            id: 'audit-plus',
            title: 'Аудит+',
            description: 'Тим, хто хоче впроваджувати план разом із менторами',
            price: { kind: 'fixed', amount: 650, currency: 'USD' },
            contents: [
              'Увесь аудит',
              '4 тижні впровадження: ти робиш за планом',
              'Ментор з продукту і структури та технічний ментор перевіряють кожен етап і домашні завдання',
              'Підказки з налаштувань і коригування плану за потреби',
            ],
            result:
              'Карта пропозиції і впроваджені перші кроки під контролем менторів',
          },
        ],
      },
    ],
  },
  {
    id: 'school',
    number: '02',
    title: 'Власний онлайн-продукт або школа',
    description:
      'Експертам, у яких є готові матеріали (відеоуроки, навчальні матеріали, чек-листи, PDF тощо) і які хочуть віддати технічну частину.',
    groups: [
      {
        id: 'product',
        title: 'Продукт',
        selection: 'multiple',
        products: [
          {
            id: 'online-course',
            title: 'Онлайн-курс під ключ (без сайту)',
            description: 'Готовий курс із програмою і налаштованою платформою',
            price: { kind: 'from', amount: 1500, currency: 'USD' },
            contents: [
              'Аналіз цільової аудиторії',
              'Програма курсу',
              'Структура модулів',
              'План уроків (які уроки потрібно зняти)',
              'Тарифи',
              'Налаштування курсу на платформі',
              'Налаштування оплат',
              'Тестова покупка',
            ],
          },
        ],
      },
      {
        id: 'platform',
        title: 'Платформа',
        selection: 'multiple',
        products: [
          {
            id: 'online-school',
            title: 'Онлайн-школа з нуля',
            description: 'Налаштована платформа для твоїх курсів',
            price: { kind: 'from', amount: 49500, currency: 'UAH' },
            contents: [
              'Налаштування платформи',
              'Курси й модулі',
              'Графік відкриття уроків',
              'Тарифи й доступи',
              'Листи учням',
            ],
          },
        ],
      },
      {
        id: 'website',
        title: 'Сайт',
        hint: 'Обери один варіант',
        selection: 'single',
        products: [
          {
            id: 'landing',
            title: 'Лендинг',
            description: 'Односторінковий сайт під твій продукт',
            price: { kind: 'from', amount: 8000, currency: 'UAH' },
            contents: [
              'Структура сторінки',
              'Блоки під продукт',
              'Кнопки оплати чи заявки',
            ],
          },
          {
            id: 'website-ten',
            title: 'Сайт до 10 сторінок на готовому шаблоні',
            description:
              'Швидкий старт: беремо готовий дизайн і налаштовуємо його під твій продукт',
            price: { kind: 'from', amount: 18000, currency: 'UAH' },
            contents: [
              'Структура сторінок',
              'Підбір шаблону',
              'Налаштування шаблону під твій продукт і твої кольори',
            ],
          },
          {
            id: 'website-custom',
            title: 'Сайт з унікальним дизайном під твій бренд',
            description:
              'Від 1 сторінки: дизайн малюємо з нуля, сайт не схожий на жоден шаблон',
            price: { kind: 'from', amount: 35000, currency: 'UAH' },
            contents: [
              'Прототип структури',
              'Унікальний дизайн під твій бренд',
              'Розробка блоків під замовлення',
            ],
          },
        ],
      },
      {
        id: 'payments',
        title: 'Оплата й облік',
        hint: 'Можна обрати кілька блоків',
        selection: 'multiple',
        products: [
          {
            id: 'online-payments',
            title: 'Налаштування та інтеграція онлайн-оплат',
            description: 'Підключення оплат до школи, курсу чи сайту',
            price: { kind: 'from', amount: 3000, currency: 'UAH' },
            contents: [
              'Підключення платіжної системи',
              'Інтеграція зі школою чи сайтом',
              'Тестова оплата',
            ],
          },
          {
            id: 'crm',
            title: 'CRM-інтеграція',
            description: 'Облік клієнтів і продажів',
            price: { kind: 'from', amount: 5000, currency: 'UAH' },
            contents: ['Підключення CRM', 'Зв’язок зі школою'],
          },
        ],
      },
      {
        id: 'community',
        title: 'Спільнота',
        selection: 'multiple',
        products: [
          {
            id: 'telegram-club',
            title: 'Закритий Telegram-клуб або канал за підпискою',
            description: 'Платна спільнота з автоматичним доступом',
            price: { kind: 'from', amount: 20000, currency: 'UAH' },
            contents: [
              'Створення клубу чи каналу',
              'Підключення оплати й автоматичних списань',
              'Налаштування доступів',
            ],
          },
        ],
      },
      {
        id: 'search',
        title: 'Аналітика й пошук',
        hint: 'Можна обрати кілька блоків',
        selection: 'multiple',
        products: [
          {
            id: 'analytics',
            title: 'Підключення аналітики та реклами',
            description:
              'GA4, Google Ads, Search Console, Tag Manager. Без ведення реклами',
            price: { kind: 'from', amount: 6000, currency: 'UAH' },
            contents: [
              'Google Analytics 4',
              'Google Ads',
              'Google Search Console',
              'Google Tag Manager',
              'Відстеження покупок',
            ],
          },
          {
            id: 'seo',
            title: 'SEO-оптимізація',
            description: 'Щоб сайт знаходили в Google',
            price: { kind: 'from', amount: 5000, currency: 'UAH' },
            contents: ['Базове SEO-налаштування сайту'],
          },
        ],
      },
    ],
  },
  {
    id: 'brand',
    number: '03',
    title: 'Упаковка власного бренду',
    description:
      'Додатково: для експертів, які хочуть впізнаваний стиль на всіх своїх сторінках і матеріалах.',
    groups: [
      {
        id: 'branding',
        title: 'Бренд',
        hint: 'Можна обрати кілька блоків',
        selection: 'multiple',
        products: [
          {
            id: 'brand-identity',
            title: 'Логотип, шрифти й кольори',
            description: 'Основа твого фірмового стилю',
            price: { kind: 'from', amount: 5000, currency: 'UAH' },
            contents: [
              'Логотип',
              'Підбір фірмових шрифтів',
              'Підбір фірмових кольорів',
            ],
          },
          {
            id: 'design-templates',
            title: 'Дизайн шаблонів',
            description: 'Навчальні матеріали в одному стилі',
            price: { kind: 'fixed', amount: 150, currency: 'USD' },
            contents: [
              'Чек-листи',
              'PDF-файли',
              'Сертифікати',
              'Обкладинки уроків',
              'Обкладинки хайлайтів',
            ],
          },
        ],
      },
    ],
  },
];

export const products = stages.flatMap((stage) =>
  stage.groups.flatMap((group) => group.products),
);
