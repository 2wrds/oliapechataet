import heroImage from '../assets/images/hero_workshop_objects_1796647483204.jpg';
import workshopImage from '../assets/images/workshop_studio_process_1796647483929.jpg';
import dualsenseImage from '../assets/images/product_dualsense_stand_1796647483984.jpg';
import organizerImage from '../assets/images/product_desk_organizer_1796647484797.jpg';
import vaseImage from '../assets/images/product_sculptural_vase_1796647484802.jpg';
import figurineImage from '../assets/images/product_custom_figurine_1796647484720.jpg';

import { CategoryId, DemoReview, Product, ProductColor } from '../types/shop';

export const STUDIO_IMAGES = {
  hero: heroImage,
  workshop: workshopImage,
  dualsense: dualsenseImage,
  organizer: organizerImage,
  vase: vaseImage,
  figurine: figurineImage,
} as const;

export const FILAMENT_COLORS: Record<string, ProductColor> = {
  milk: { id: 'milk', name: 'Молочный', hex: '#F3EFE6', shadeHex: '#DDD5C7' },
  sand: { id: 'sand', name: 'Тёплый песок', hex: '#D8C7AE', shadeHex: '#B9A488' },
  oat: { id: 'oat', name: 'Овсяный меланж', hex: '#E4DACB', shadeHex: '#C5B8A5' },
  stone: { id: 'stone', name: 'Светлый камень', hex: '#C9C4BC', shadeHex: '#A6A096' },
  graphite: { id: 'graphite', name: 'Матовый графит', hex: '#3E3A36', shadeHex: '#25221F' },
  sage: { id: 'sage', name: 'Шалфей', hex: '#A9B2A2', shadeHex: '#889280' },
  terracotta: { id: 'terracotta', name: 'Тёплая глина', hex: '#C48F77', shadeHex: '#A36F58' },
  espresso: { id: 'espresso', name: 'Горький шоколад', hex: '#59483B', shadeHex: '#3D3026' },
};

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Все изделия' },
  { id: 'gaming', label: 'Аксессуары для геймеров' },
  { id: 'organization', label: 'Организация пространства' },
  { id: 'decor', label: 'Декор для дома' },
  { id: 'gifts', label: 'Подарки и персонализация' },
  { id: 'toys', label: 'Игрушки и фигурки' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'dualsense-stand',
    name: 'Подставка для DualSense',
    category: 'gaming',
    categoryLabel: 'Аксессуары для геймеров',
    price: 1190,
    shortDescription: 'Архитектурная подставка с мягким ложементом, повторяющим изгибы геймпада PlayStation 5.',
    fullDescription:
      'Устойчивое основание с низким центром тяжести и плавным подъёмом под корпус DualSense. Внутри нижней площадки предусмотрена незаметная выемка под силиконовые ножки, чтобы подставка не скользила по столу или полке.',
    dimensions: '115 × 90 × 105 мм',
    material: 'Матовый PLA-пластик с бархатистой фактурой',
    printTime: '2–3 дня',
    image: STUDIO_IMAGES.dualsense,
    colors: [FILAMENT_COLORS.sand, FILAMENT_COLORS.milk, FILAMENT_COLORS.graphite, FILAMENT_COLORS.stone],
    tag: 'Хит мастерской',
  },
  {
    id: 'desk-organizer',
    name: 'Органайзер для рабочего стола',
    category: 'organization',
    categoryLabel: 'Организация пространства',
    price: 2190,
    shortDescription: 'Модульный ребристый набор из трёх секций для ручек, блокнота и мелкой канцелярии.',
    fullDescription:
      'Продуманная система хранения для спокойного рабочего места. Три самостоятельных блока можно ставить вместе в единый ансамбль или расставлять по столу в удобном порядке. Ребристая геометрия мягко рассеивает свет.',
    dimensions: '220 × 125 × 100 мм',
    material: 'Биоразлагаемый матовый PLA',
    printTime: '2–3 дня',
    image: STUDIO_IMAGES.organizer,
    colors: [FILAMENT_COLORS.oat, FILAMENT_COLORS.milk, FILAMENT_COLORS.stone, FILAMENT_COLORS.graphite],
    tag: 'Выбор покупателей',
  },
  {
    id: 'sculptural-vase',
    name: 'Декоративная ваза «Флейта»',
    category: 'decor',
    categoryLabel: 'Декор для дома',
    price: 2490,
    shortDescription: 'Высокая ваза для сухоцветов с деликатной волной вертикальных граней.',
    fullDescription:
      'Лёгкая и прочная интерьерная ваза, созданная для лагуруса, эвкалипта и веток хлопка. Вертикальные рёбра придают силуэту мягкий ритм и красиво играют с утренним светом на подоконнике или полке.',
    dimensions: 'Ø 95 × 215 мм',
    material: 'Матовый PLA-пластик под керамику',
    printTime: '2–3 дня',
    image: STUDIO_IMAGES.vase,
    colors: [FILAMENT_COLORS.milk, FILAMENT_COLORS.sand, FILAMENT_COLORS.terracotta, FILAMENT_COLORS.sage],
  },
  {
    id: 'custom-photo-figurine',
    name: 'Персонализированная фигурка по фотографии',
    category: 'gifts',
    categoryLabel: 'Подарки и персонализация',
    price: 3490,
    shortDescription: 'Авторский скульптурный портрет-бюст в гранистой стилистике по вашему снимку.',
    fullDescription:
      'Мы переносим черты лица или силуэт питомца с вашей фотографии в аккуратную low-poly или сглаженную скульптуру, подбираем масштаб и печатаем в благородном матовом оттенке под известняк или тёплый песок.',
    dimensions: 'Высота 150–170 мм',
    material: 'Минеральный PLA-композит',
    printTime: '4–6 дней',
    image: STUDIO_IMAGES.figurine,
    colors: [FILAMENT_COLORS.sand, FILAMENT_COLORS.milk, FILAMENT_COLORS.stone, FILAMENT_COLORS.espresso],
    tag: 'Индивидуально',
  },
  {
    id: 'ps5-slim-stand',
    name: 'Подставка для PS5 Slim',
    category: 'gaming',
    categoryLabel: 'Аксессуары для геймеров',
    price: 1890,
    shortDescription: 'Горизонтальные или вертикальные опоры с вентиляционным зазором для консоли.',
    fullDescription:
      'Точно выверенные опоры для PlayStation 5 Slim (версии с дисководом и Digital). Приподнимают консоль над поверхностью тумбы, улучшают циркуляцию воздуха и фиксируют корпус без лишнего визуального шума.',
    dimensions: '185 × 70 × 45 мм',
    material: 'Усиленный матовый PETG / PLA+',
    printTime: '2–3 дня',
    illustrationId: 'ps5-slim-stand',
    colors: [FILAMENT_COLORS.milk, FILAMENT_COLORS.graphite, FILAMENT_COLORS.stone, FILAMENT_COLORS.sand],
  },
  {
    id: 'headphone-stand',
    name: 'Подставка для наушников',
    category: 'gaming',
    categoryLabel: 'Аксессуары для геймеров',
    price: 1590,
    shortDescription: 'Скульптурная дуга с широким оголовьем и небольшим лотком в основании.',
    fullDescription:
      'Бережно распределяет вес полноразмерных наушников, чтобы амбушюры и мягкое оголовье не деформировались. В нижней части есть углубление для флешки, медиаторов или адаптера.',
    dimensions: '120 × 120 × 245 мм',
    material: 'Матовый PLA повышенной плотности',
    printTime: '2–3 дня',
    illustrationId: 'headphone-stand',
    colors: [FILAMENT_COLORS.espresso, FILAMENT_COLORS.sand, FILAMENT_COLORS.milk, FILAMENT_COLORS.graphite],
  },
  {
    id: 'marker-stand',
    name: 'Подставка для маркеров',
    category: 'organization',
    categoryLabel: 'Организация пространства',
    price: 1390,
    shortDescription: 'Наклонный ярусный органайзер на 24 ячейки для скетч-маркеров и брашпенов.',
    fullDescription:
      'Создана для иллюстраторов, дизайнеров и любителей скетчинга. Наклон в 18 градусов позволяет сразу видеть нумерацию колпачков и легко доставать нужный оттенок одной рукой.',
    dimensions: '175 × 110 × 125 мм',
    material: 'Матовый PLA-пластик',
    printTime: '2–3 дня',
    illustrationId: 'marker-stand',
    colors: [FILAMENT_COLORS.oat, FILAMENT_COLORS.milk, FILAMENT_COLORS.sage, FILAMENT_COLORS.stone],
  },
  {
    id: 'phone-dock',
    name: 'Настольный держатель для телефона',
    category: 'organization',
    categoryLabel: 'Организация пространства',
    price: 890,
    shortDescription: 'Лаконичная подставка с каналом для зарядного кабеля под углом 62°.',
    fullDescription:
      'Удобно ставить смартфон во время видеозвонков или работы за ноутбуком. Нижний вырез аккуратно пропускает провод зарядки без перегиба, а скруглённые бортики не царапают корпус.',
    dimensions: '82 × 95 × 105 мм',
    material: 'Матовый PLA-пластик',
    printTime: '1–2 дня',
    illustrationId: 'phone-dock',
    colors: [FILAMENT_COLORS.sand, FILAMENT_COLORS.milk, FILAMENT_COLORS.terracotta, FILAMENT_COLORS.graphite],
  },
  {
    id: 'cosmetics-organizer',
    name: 'Органайзер для косметики',
    category: 'organization',
    categoryLabel: 'Организация пространства',
    price: 1790,
    shortDescription: 'Двухъярусный лоток для флаконов, кистей, помад и уходовых баночек.',
    fullDescription:
      'Спокойная геометрия и влагостойкий пластик делают этот органайзер уместным как на туалетном столике, так и на полке в ванной. Легко моется тёплой водой.',
    dimensions: '210 × 130 × 95 мм',
    material: 'Влагостойкий матовый PETG',
    printTime: '2–3 дня',
    illustrationId: 'cosmetics-organizer',
    colors: [FILAMENT_COLORS.milk, FILAMENT_COLORS.oat, FILAMENT_COLORS.sage, FILAMENT_COLORS.terracotta],
  },
  {
    id: 'cable-holder',
    name: 'Держатель для кабелей',
    category: 'organization',
    categoryLabel: 'Организация пространства',
    price: 690,
    shortDescription: 'Настольный фиксатор на 5 проводов, чтобы зарядки не соскальзывали со стола.',
    fullDescription:
      'Компактный утяжелённый блок с эластичными прорезями под кабели USB-C, Lightning и HDMI. Держит провода под рукой и наводит порядок у края рабочего стола.',
    dimensions: '96 × 34 × 24 мм',
    material: 'Комбинация PLA и упругого TPU',
    printTime: '1–2 дня',
    illustrationId: 'cable-holder',
    colors: [FILAMENT_COLORS.graphite, FILAMENT_COLORS.stone, FILAMENT_COLORS.sand, FILAMENT_COLORS.milk],
  },
  {
    id: 'decor-figurine',
    name: 'Декоративная фигурка «Баланс»',
    category: 'decor',
    categoryLabel: 'Декор для дома',
    price: 1490,
    shortDescription: 'Минималистичная скульптура из пересекающихся арок в духе скандинавской керамики.',
    fullDescription:
      'Небольшой арт-объект для книжной полки, кофейного столика или рабочего стеллажа. Печатается с высокой детализацией слоёв, создающих приятную на ощупь тактильную поверхность.',
    dimensions: '110 × 65 × 165 мм',
    material: 'Матовый PLA с минеральной добавкой',
    printTime: '2 дня',
    illustrationId: 'decor-figurine',
    colors: [FILAMENT_COLORS.milk, FILAMENT_COLORS.sand, FILAMENT_COLORS.terracotta, FILAMENT_COLORS.espresso],
  },
  {
    id: 'name-plaque',
    name: 'Индивидуальная именная табличка',
    category: 'gifts',
    categoryLabel: 'Подарки и персонализация',
    price: 1290,
    shortDescription: 'Объёмная настольная или дверная табличка с именем, фразой или названием студии.',
    fullDescription:
      'Вы сами задаёте текст и сочетание оттенков основы и объёмных букв. Отлично подходит в качестве тёплого подарка коллеге, на новоселье или для оформления детской комнаты.',
    dimensions: '200 × 32 × 55 мм',
    material: 'Двухцветный матовый PLA',
    printTime: '2–3 дня',
    illustrationId: 'name-plaque',
    colors: [FILAMENT_COLORS.espresso, FILAMENT_COLORS.milk, FILAMENT_COLORS.sage, FILAMENT_COLORS.sand],
  },
  {
    id: 'articulated-dragon',
    name: 'Подвижный антистресс-дракон «Лён»',
    category: 'toys',
    categoryLabel: 'Игрушки и фигурки',
    price: 1550,
    shortDescription: 'Гибкая шарнирная фигурка из 24 подвижных звеньев, напечатанная единой деталью.',
    fullDescription:
      'Приятно перебирать в руках во время звонков или отдыха. Все звенья соединены прямо в процессе печати без клея и металлических креплений, плавно изгибаются и принимают разные позы.',
    dimensions: 'Длина 280 мм',
    material: 'Шелковистый матовый PLA',
    printTime: '2 дня',
    illustrationId: 'articulated-dragon',
    colors: [FILAMENT_COLORS.sage, FILAMENT_COLORS.sand, FILAMENT_COLORS.terracotta, FILAMENT_COLORS.milk],
  },
  {
    id: 'scandi-fox',
    name: 'Коллекционная фигурка «Сканди-лис»',
    category: 'toys',
    categoryLabel: 'Игрушки и фигурки',
    price: 1150,
    shortDescription: 'Уютный гранёный лисёнок на полку или рабочий стол с мягкими матовыми гранями.',
    fullDescription:
      'Лёгкая полигональная фигурка, которая одинаково гармонично смотрится в детской комнате и рядом с монитором. Безопасный и гладкий материал без острых заусенцев.',
    dimensions: '85 × 95 × 125 мм',
    material: 'Экологичный матовый PLA',
    printTime: '1–2 дня',
    illustrationId: 'scandi-fox',
    colors: [FILAMENT_COLORS.terracotta, FILAMENT_COLORS.oat, FILAMENT_COLORS.milk, FILAMENT_COLORS.stone],
  },
];

export const DEMO_REVIEWS: DemoReview[] = [
  {
    id: 'rev-1',
    authorName: 'Алина Соколова',
    city: 'Москва',
    productName: 'Органайзер для рабочего стола',
    productId: 'desk-organizer',
    image: STUDIO_IMAGES.organizer,
    text: 'Заказывала в цвете «Овсяный меланж» для домашнего кабинета. Вживую фактура напоминает матовую керамику, блокноты и ручки наконец-то стоят на своих местах, а не разбросаны по столу.',
    dateLabel: 'Пример оформления отзыва',
  },
  {
    id: 'rev-2',
    authorName: 'Дмитрий Волков',
    city: 'Санкт-Петербург',
    productName: 'Подставка для DualSense',
    productId: 'dualsense-stand',
    image: STUDIO_IMAGES.dualsense,
    text: 'Очень аккуратная печать без лишних заусенцев. Геймпад ложится ровно, не шатается, а тёплый песочный оттенок идеально подошёл к светлой ТВ-тумбе.',
    dateLabel: 'Пример оформления отзыва',
  },
  {
    id: 'rev-3',
    authorName: 'Мария Крылова',
    city: 'Екатеринбург',
    productName: 'Декоративная ваза «Флейта»',
    productId: 'sculptural-vase',
    image: STUDIO_IMAGES.vase,
    text: 'Брала в подарок подруге с букетом сухоцветов. Лёгкая, но устойчивая, очень красиво смотрится на утреннем солнце за счёт вертикальных граней.',
    dateLabel: 'Пример оформления отзыва',
  },
];

export function formatPriceRub(value: number): string {
  return `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;
}
