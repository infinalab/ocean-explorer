import type { Creature } from '../schema';

/**
 * Extra well-known deep-sea animals spanning the twilight-to-midnight
 * boundary and hydrothermal vents. Zone is derived from displayDepth.
 */
export const EXTRAS: Creature[] = [
  {
    id: 'giant-isopod',
    category: 'crustacean',
    name: { zh: '大王具足虫', en: 'Giant Isopod' },
    scientific: 'Bathynomus giganteus',
    depth: {
      typical: [365, 730],
      observed: [310, 2300],
    },
    displayDepth: 712,
    size: {
      lengthM: [0.19, 0.37],
      maxM: 0.5,
    },
    diet: {
      zh: '食腐动物，吃沉到海底的死鱼、死鲸等',
      en: 'Scavenger: eats dead fish, whales and other food that sinks to the seafloor',
    },
    distribution: {
      zh: '西大西洋的深海海底，包括墨西哥湾',
      en: 'Deep seafloor of the western Atlantic, including the Gulf of Mexico',
    },
    adaptations: [
      {
        zh: '遇到危险时能把身体卷成一个硬硬的球',
        en: 'Can roll up into a hard, armored ball when in danger',
      },
      {
        zh: '能长时间不吃东西，等待下一顿美餐沉下来',
        en: 'Can go a long time without eating while it waits for the next meal to sink down',
      },
    ],
    kidLine: {
      zh: '我是海底的“清洁工”，害怕时就卷成一个球！',
      en: 'I clean up the seafloor, and I roll into a ball when I feel shy!',
    },
    facts: [
      {
        zh: '大王具足虫是潮虫（鼠妇）的远房亲戚，但个头大得多。',
        en: 'It is a relative of the little pill bugs found in gardens, but much, much bigger.',
      },
      {
        zh: '日本一家水族馆的一只大王具足虫据报道约5年没有进食。',
        en: 'One giant isopod at an aquarium in Japan reportedly did not eat for about 5 years.',
      },
    ],
    art: {
      plan: 'shrimp',
      variant: 'isopod',
      palette: { body: '#c9b8a6', fin: '#a8927c' },
    },
    behavior: 'curl-up',
    foods: ['carrion', 'seagrass', 'coral'],
    star: true,
    uncertain: {
      zh: '日本水族馆约5年不进食的说法来自水族馆的报道，其原因尚不清楚。',
      en: 'The roughly 5-year fast at a Japanese aquarium comes from aquarium reports, and the reason is not well understood.',
    },
    sources: ['sealifebase', 'noaa-oe', 'worms'],
  },
  {
    id: 'blobfish',
    category: 'fish',
    name: { zh: '水滴鱼', en: 'Blobfish' },
    scientific: 'Psychrolutes marcidus',
    depth: {
      typical: [600, 1200],
    },
    displayDepth: 1060,
    size: { lengthM: 0.3, note: { zh: '最大约0.3米', en: 'up to about 0.3 m' } },
    diet: {
      zh: '吃从身边漂过的螃蟹、贝类和海胆等小动物',
      en: 'Crabs, molluscs, sea urchins and other small animals that drift past',
    },
    distribution: {
      zh: '澳大利亚东南部和新西兰附近的深海',
      en: 'Deep waters off southeastern Australia and New Zealand',
    },
    adaptations: [
      {
        zh: '身体是果冻一样的软肉，比水稍微轻一点，不用费力就能悬浮',
        en: 'Its jelly-like flesh is slightly less dense than water, so it hovers with little effort',
      },
      {
        zh: '慢慢漂着等食物经过，很节省力气',
        en: 'Saves energy by floating slowly and waiting for food to come by',
      },
    ],
    kidLine: {
      zh: '在深海的家里，我看起来就像一条普通的小鱼！',
      en: 'Down in my deep-sea home, I look just like a normal fish!',
    },
    facts: [
      {
        zh: '我们常见的“水滴”样子，是它被拉到水面时因水压变化受伤造成的。',
        en: 'The famous "blob" look comes from pressure damage when it is brought up to the surface.',
      },
      {
        zh: '在深海高压下，水滴鱼的样子和其他鱼差不多。',
        en: 'Under the high pressure of the deep sea, it looks much like other fish.',
      },
    ],
    art: {
      plan: 'fish',
      variant: 'blob',
      elongation: 2.4,
      tail: 'none',
      dorsal: 'none',
      mouth: 'down',
      eye: 'normal',
      palette: { body: '#e8b4b0', belly: '#f3d3cf', fin: '#d99c98' },
    },
    foods: ['shellfish', 'seals', 'seagrass'],
    star: true,
    sources: ['fishbase', 'australian-museum'],
  },
  {
    id: 'yeti-crab',
    category: 'crustacean',
    name: { zh: '雪人蟹', en: 'Yeti Crab' },
    scientific: 'Kiwa hirsuta',
    depth: {
      typical: [2150, 2300],
    },
    displayDepth: 2200,
    size: { lengthM: 0.15 },
    diet: {
      zh: '可能以长在自己毛上的细菌为食',
      en: 'Thought to feed on bacteria growing on its hairy arms',
    },
    distribution: {
      zh: '南太平洋太平洋-南极洋脊附近（复活节微板块）的热液喷口',
      en: 'Hydrothermal vents on the Pacific-Antarctic Ridge near the Easter Microplate, South Pacific',
    },
    adaptations: [
      {
        zh: '手臂上长满长长的“毛”（刚毛），上面住着细菌',
        en: 'Its arms are covered in long hair-like setae that host bacteria',
      },
      {
        zh: '眼睛几乎看不见，在黑暗中靠触觉生活',
        en: 'It is nearly blind and relies on touch in the dark',
      },
    ],
    kidLine: {
      zh: '我的手臂毛茸茸的，像穿了一件白色毛衣！',
      en: 'My arms are fuzzy, like I am wearing a white sweater!',
    },
    facts: [
      {
        zh: '雪人蟹在2005年被描述为新物种，发现它的考察有MBARI的罗伯特·弗里延胡克参与。',
        en: 'It was described as a new species in 2005, after an expedition that included MBARI scientist Robert Vrijenhoek.',
      },
      {
        zh: '它虽然叫“蟹”，其实和铠甲虾（刺铠虾）的亲缘更近。',
        en: 'Despite its name, it is more closely related to squat lobsters than to true crabs.',
      },
    ],
    art: {
      plan: 'crab',
      variant: 'yeti',
      palette: { body: '#efe6d6', fin: '#e3d6bf' },
    },
    foods: ['bacteria', 'fish', 'seagrass'],
    star: true,
    uncertain: {
      zh: '目前只采集到很少的标本，它的深度范围和食性还不完全清楚。',
      en: 'Only a few specimens are known, so its depth range and diet are not fully understood.',
    },
    sources: ['mbari', 'worms', 'sealifebase'],
  },
  {
    id: 'scaly-foot-snail',
    category: 'mollusc',
    name: { zh: '鳞角腹足蜗牛', en: 'Scaly-foot Snail' },
    scientific: 'Chrysomallon squamiferum',
    depth: {
      typical: [2400, 2900],
    },
    displayDepth: 2700,
    size: { lengthM: 0.045, note: { zh: '壳宽最大约45毫米', en: 'shell up to about 45 mm' } },
    diet: {
      zh: '靠体内一个大腺体里的共生细菌提供养分',
      en: 'Gets its food from symbiotic bacteria living in a large gland inside its body',
    },
    distribution: {
      zh: '印度洋的热液喷口',
      en: 'Hydrothermal vents in the Indian Ocean',
    },
    adaptations: [
      {
        zh: '脚上覆盖着含铁的硫化物鳞片（如胶黄铁矿和黄铁矿），像一身盔甲',
        en: 'Its foot is covered in iron-sulfide scales (such as greigite and pyrite), like a suit of armor',
      },
      {
        zh: '外壳也有一层硫化铁',
        en: 'Its shell also has a layer of iron sulfide',
      },
    ],
    kidLine: {
      zh: '我穿着一身铁做的盔甲，是一只勇敢的小蜗牛！',
      en: 'I wear armor made of iron, and I am a brave little snail!',
    },
    facts: [
      {
        zh: '它是已知唯一用铁硫化物给身体“穿盔甲”的动物之一。',
        en: 'It is one of the only animals known to build armor from iron sulfide minerals.',
      },
      {
        zh: '2019年，它成为第一种因深海采矿威胁而被IUCN列为“濒危”的动物。',
        en: 'In 2019 it became the first animal listed as Endangered by the IUCN because of the threat of deep-sea mining.',
      },
    ],
    art: {
      plan: 'shell',
      variant: 'scaly-foot',
      palette: { body: '#2f2a26', accent: '#6b5a46', fin: '#3b3530' },
    },
    star: true,
    sources: ['iucn', 'nhm', 'jamstec'],
  },
  {
    id: 'giant-tube-worm',
    category: 'other',
    name: { zh: '巨型管虫', en: 'Giant Tube Worm' },
    scientific: 'Riftia pachyptila',
    depth: {
      typical: [1900, 3600],
    },
    displayDepth: 2500,
    size: { lengthM: 2, note: { zh: '最长约2米', en: 'up to about 2 m long' } },
    diet: {
      zh: '没有嘴也没有肠胃，靠体内的共生细菌通过化能合成制造养分',
      en: 'Has no mouth or gut; symbiotic bacteria inside it make food by chemosynthesis',
    },
    distribution: {
      zh: '东太平洋海隆和加拉帕戈斯裂谷的热液喷口',
      en: 'Hydrothermal vents on the East Pacific Rise and the Galápagos Rift',
    },
    adaptations: [
      {
        zh: '红色的羽状鳃含有血红蛋白，帮体内细菌收集需要的化学物质',
        en: 'Its red plume is full of hemoglobin and collects chemicals for its bacteria',
      },
      {
        zh: '住在自己分泌的白色硬管里，可以把身体缩进去保护自己',
        en: 'Lives in a tough white tube it makes, and can pull back inside for safety',
      },
    ],
    kidLine: {
      zh: '我没有嘴巴，是身体里的小细菌在帮我做饭！',
      en: 'I have no mouth, so tiny bacteria inside me make my food!',
    },
    facts: [
      {
        zh: '1977年，科学家乘坐“阿尔文”号深潜器在加拉帕戈斯裂谷首次发现热液喷口，也看到了巨型管虫。',
        en: 'In 1977, scientists in the submersible Alvin discovered hydrothermal vents at the Galápagos Rift and saw giant tube worms there.',
      },
      {
        zh: '它们的能量不是来自阳光，而是来自喷口冒出的化学物质。',
        en: 'Their energy comes not from sunlight but from chemicals pouring out of the vents.',
      },
    ],
    art: {
      plan: 'other',
      variant: 'tube-worm',
      palette: { body: '#f2efe6', accent: '#e2263b' },
    },
    foods: ['bacteria', 'fish', 'seagrass'],
    star: true,
    sources: ['mbari', 'whoi', 'si-ocean', 'noaa-oe'],
  },
  {
    id: 'pompeii-worm',
    category: 'other',
    name: { zh: '庞贝蠕虫', en: 'Pompeii Worm' },
    scientific: 'Alvinella pompejana',
    depth: {
      typical: [2000, 3000],
    },
    displayDepth: 2600,
    size: { lengthM: 0.1 },
    diet: {
      zh: '可能以细菌和附近的有机物为食',
      en: 'Thought to feed on bacteria and nearby organic material',
    },
    distribution: {
      zh: '东太平洋海隆的热液喷口',
      en: 'Hydrothermal vents on the East Pacific Rise',
    },
    adaptations: [
      {
        zh: '住在“黑烟囱”壁上的管子里',
        en: 'Lives in tubes on the walls of black smoker chimneys',
      },
      {
        zh: '背上长着一层像羊毛一样的细菌',
        en: 'Has a fleece-like coat of bacteria on its back',
      },
    ],
    kidLine: {
      zh: '我住在热热的海底烟囱上，背上还披着细菌毛毯！',
      en: 'I live on a warm undersea chimney and wear a bacteria blanket!',
    },
    facts: [
      {
        zh: '庞贝蠕虫是已知最耐热的复杂动物之一。',
        en: 'It is one of the most heat-tolerant complex animals known.',
      },
      {
        zh: '它住的管子里比喷口流出的热水凉得多；实验室测试中，它在约50至55摄氏度时死亡。',
        en: 'Its tube is much cooler than the vent water; in lab tests it died at about 50–55 °C.',
      },
    ],
    art: {
      plan: 'other',
      variant: 'bristle-worm',
      palette: { body: '#d8c9c0', accent: '#e2263b' },
    },
    star: true,
    uncertain: {
      zh: '它到底能承受多高的温度，科学家仍在研究；深度范围为大致估计。',
      en: 'Scientists are still studying exactly how much heat it can tolerate; its depth range is approximate.',
    },
    sources: ['whoi', 'noaa-oe', 'worms'],
  },
];
