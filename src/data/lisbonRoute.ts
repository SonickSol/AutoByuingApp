export interface RouteStop {
  id: number;
  name: string;
  nameUk: string;
  category: 'monument' | 'viewpoint' | 'culture' | 'food' | 'waterfront';
  timeAtStop: number; // minutes
  walkToNext: number | null; // minutes
  description: string;
  tip: string;
  coordinates: { lat: number; lng: number };
}

export const LISBON_JERONIMOS_ROUTE: RouteStop[] = [
  {
    id: 1,
    name: 'Mosteiro dos Jerónimos',
    nameUk: 'Монастир Жеронімуш',
    category: 'monument',
    timeAtStop: 20,
    walkToNext: 7,
    description:
      'Шедевр мануелінської архітектури XV ст. та об'єкт ЮНЕСКО. Огляньте величний портал Святої Марії та внутрішній двір — одні з найвитонченіших у Португалії.',
    tip: 'Вхід до клуатру платний (~10€), але вид фасаду з площі абсолютно безкоштовний і не менш вражаючий.',
    coordinates: { lat: 38.6978, lng: -9.2063 },
  },
  {
    id: 2,
    name: 'Padrão dos Descobrimentos',
    nameUk: 'Пам'ятник Першовідкривачам',
    category: 'viewpoint',
    timeAtStop: 15,
    walkToNext: 12,
    description:
      'Монументальна стела 56 м заввишки на березі Тежу, зведена 1960 року. 33 фігури португальських мореплавців на чолі з Енріке Мореплавцем. Можна підняти на ліфті нагору.',
    tip: 'З оглядового майданчика відкривається найкращий вид на монастир Жеронімуш. Підйом коштує ~5€.',
    coordinates: { lat: 38.6936, lng: -9.2055 },
  },
  {
    id: 3,
    name: 'Torre de Belém',
    nameUk: 'Вежа Белен',
    category: 'monument',
    timeAtStop: 20,
    walkToNext: 10,
    description:
      'Культовий символ Лісабона, збудований у XVI ст. як сторожова вежа на вході до гавані. Поєднує мануелінський та мавританський стилі. Оточена водою при приливі.',
    tip: 'Черга всередину може бути довгою — вежа прекрасна ззовні. Краще помилуватися видом від берега та зробити фото.',
    coordinates: { lat: 38.6916, lng: -9.2160 },
  },
  {
    id: 4,
    name: 'Ribeira de Belém',
    nameUk: 'Набережна Белен',
    category: 'waterfront',
    timeAtStop: 15,
    walkToNext: 8,
    description:
      'Спокійна прогулянка вздовж Тежу назад до Белена. Зліва — ріка та міст 25 де Абріл, схожий на Golden Gate, справа — зелені сади та тераси.',
    tip: 'У саду Jardim de Belém є лавки з тіньовими місцями — ідеально відпочити хвилину перед фінальним пунктом.',
    coordinates: { lat: 38.6945, lng: -9.2090 },
  },
  {
    id: 5,
    name: 'Pastéis de Belém',
    nameUk: 'Кав'ярня Паштеіш де Белен',
    category: 'food',
    timeAtStop: 15,
    walkToNext: null,
    description:
      'Рецепт оригінального паштель де ната тут зберігається з 1837 року. Хрустке листкове тісто, ванільний крем і кориця — найкраще завершення маршруту.',
    tip: 'Беріть із собою (para levar) — швидше й можна насолодитися на набережній. Ціна ~1.30€ за штуку.',
    coordinates: { lat: 38.6975, lng: -9.2028 },
  },
];

export const ROUTE_META = {
  totalDuration: 120,
  totalWalk: 37,
  distance: '3.2 км',
  difficulty: 'Легко',
  startPoint: 'Монастир Жеронімуш',
};
