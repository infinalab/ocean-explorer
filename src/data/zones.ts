import type { Bi, ZoneId } from './schema';

export interface Zone {
  id: ZoneId;
  name: Bi;
  range: [number, number];
  /** Short, child-friendly intro spoken when entering the zone. */
  intro: Bi;
  /** One-line science note. */
  science: Bi;
}

export const MAX_DEPTH = 10935; // Challenger Deep, approx. (published estimates ~10,920–10,935 m)

export const ZONES: Zone[] = [
  {
    id: 'sunlight',
    name: { zh: '阳光层', en: 'Sunlight Zone' },
    range: [0, 200],
    intro: { zh: '这里阳光明亮，住着许多五颜六色的动物！', en: 'The water is bright and full of colorful animals!' },
    science: {
      zh: '几乎所有海洋植物（浮游植物）都生活在这里，因为它们需要阳光。',
      en: 'Almost all ocean plants (phytoplankton) live here because they need sunlight.',
    },
  },
  {
    id: 'twilight',
    name: { zh: '暮光层', en: 'Twilight Zone' },
    range: [200, 1000],
    intro: { zh: '光线越来越暗了，就像傍晚一样。', en: 'It is getting darker, like the evening sky.' },
    science: {
      zh: '这里的光太弱，植物无法生长。很多动物每天晚上游到上面去吃东西。',
      en: 'The light is too dim for plants. Many animals swim up every night to eat.',
    },
  },
  {
    id: 'midnight',
    name: { zh: '午夜层', en: 'Midnight Zone' },
    range: [1000, 4000],
    intro: { zh: '这里一片漆黑，只有动物自己发出的光。', en: 'It is totally dark here. The only light comes from animals.' },
    science: {
      zh: '阳光到不了这里。很多动物会发光，这叫"生物发光"。',
      en: 'No sunlight reaches here. Many animals make their own light: bioluminescence.',
    },
  },
  {
    id: 'abyssal',
    name: { zh: '深渊层', en: 'Abyssal Zone' },
    range: [4000, 6000],
    intro: { zh: '我们到了又冷又黑的深海平原。', en: 'We reached the cold, dark abyssal plains.' },
    science: {
      zh: '海水接近冰点，压力是海面的四百多倍。海底覆盖着软软的泥。',
      en: 'The water is near freezing and the pressure is over 400 times that at the surface.',
    },
  },
  {
    id: 'hadal',
    name: { zh: '超深渊层', en: 'Hadal Zone' },
    range: [6000, MAX_DEPTH],
    intro: { zh: '欢迎来到深海海沟，地球上最深的地方！', en: 'Welcome to the ocean trenches, the deepest places on Earth!' },
    science: {
      zh: '"Hadal"来自希腊神话中的冥界哈迪斯。这里只有很少的人去过。',
      en: '"Hadal" comes from Hades, the Greek underworld. Very few people have been here.',
    },
  },
];

export function zoneAt(depth: number): Zone {
  for (let i = ZONES.length - 1; i >= 0; i--) if (depth >= ZONES[i].range[0]) return ZONES[i];
  return ZONES[0];
}
