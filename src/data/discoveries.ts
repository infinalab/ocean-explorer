import type { Bi } from './schema';

export type ExperienceId = 'light-lab' | 'pressure-lab' | 'vent' | 'whale-fall' | 'everest' | 'size-compare' | 'glow-lab';

export interface Discovery {
  id: string;
  depth: number;
  title: Bi;
  kid: Bi; // one or two short sentences
  more: Bi; // for grown-ups
  /** real = factual explanation; sim = simplified simulation (labelled in UI) */
  tag: 'real' | 'sim';
  experience?: ExperienceId;
  sources: string[];
}

export const DISCOVERIES: Discovery[] = [
  {
    id: 'colors',
    depth: 25,
    title: { zh: '颜色去哪儿了？', en: 'Where did the colors go?' },
    kid: { zh: '越往下潜，红色最先消失，然后是黄色和绿色，最后只剩下蓝色。', en: 'As we go deeper, red disappears first, then yellow and green. Only blue is left.' },
    more: {
      zh: '水会吸收光。波长较长的红光在头几米到十几米就被大量吸收，蓝光能走得最远，所以深海看起来是蓝色的。很多深海动物是红色的——在没有红光的地方，红色看起来就像黑色。',
      en: 'Water absorbs light. Long-wavelength red light is absorbed within the first few to tens of metres, while blue light travels farthest, which is why the sea looks blue. Many deep-sea animals are red: where there is no red light, red looks black.',
    },
    tag: 'sim',
    experience: 'light-lab',
    sources: ['noaa-ocean-service', 'noaa-oe'],
  },
  {
    id: 'reef',
    depth: 45,
    title: { zh: '珊瑚礁', en: 'Coral reefs' },
    kid: { zh: '珊瑚其实是许多小动物！它们一起盖起了海底的"城市"。', en: 'Corals are actually tiny animals! Together they build cities under the sea.' },
    more: {
      zh: '造礁珊瑚的珊瑚虫体内住着能进行光合作用的藻类，所以它们需要阳光充足的浅水。珊瑚礁只占海底很小一部分，却养育了大约四分之一的海洋物种。',
      en: 'Reef-building coral polyps host algae that photosynthesize, so they need sunny shallow water. Reefs cover a tiny fraction of the seafloor yet support roughly a quarter of marine species.',
    },
    tag: 'real',
    sources: ['noaa-ocean-service', 'si-ocean'],
  },
  {
    id: 'pressure',
    depth: 160,
    title: { zh: '水的压力', en: 'Water pressure' },
    kid: { zh: '每往下10米，海水就多压你一个"大气压"。越深，压得越紧！', en: 'Every 10 m deeper, the water pushes one more "atmosphere" on you. Deeper means more squeeze!' },
    more: {
      zh: '在海面我们感受到1个大气压。每下降约10米增加约1个大气压。在挑战者深渊，压力超过1,000个大气压。装着空气的东西（比如气球）会被压扁；深海动物身体里大多没有充气的空间，所以不怕压。',
      en: 'At the surface we feel 1 atmosphere. Each ~10 m of seawater adds ~1 atmosphere; at Challenger Deep it exceeds 1,000. Air-filled things like balloons get squeezed; most deep-sea animals have no air spaces, so pressure does not crush them.',
    },
    tag: 'sim',
    experience: 'pressure-lab',
    sources: ['noaa-ocean-service'],
  },
  {
    id: 'migration',
    depth: 420,
    title: { zh: '每晚的大迁徙', en: 'The nightly migration' },
    kid: { zh: '每天晚上，许多小动物游到上面吃东西，天亮前再游回来。', en: 'Every night, lots of animals swim up to eat, then swim back down before morning.' },
    more: {
      zh: '这叫"昼夜垂直迁移"，被认为是地球上规模最大的动物迁徙之一。灯笼鱼、磷虾和桡足类等在黑暗掩护下到表层觅食，白天回到暮光层躲避捕食者。',
      en: 'This diel vertical migration is considered one of the largest animal migrations on Earth. Lanternfish, krill and copepods feed near the surface under cover of darkness and return to the twilight zone by day.',
    },
    tag: 'real',
    sources: ['whoi', 'noaa-oe'],
  },
  {
    id: 'glow',
    depth: 640,
    title: { zh: '为什么动物会发光？', en: 'Why do animals glow?' },
    kid: { zh: '在黑暗里，发光可以帮动物找朋友、找食物，或者把别人吓跑！', en: 'In the dark, glowing helps animals find friends, find food, or scare others away!' },
    more: {
      zh: '生物发光来自一种化学反应（荧光素和荧光素酶）。研究认为大多数生活在中层水域的动物都能发光。用途包括伪装（腹部发光抵消影子）、引诱猎物、警告和交流。',
      en: 'Bioluminescence comes from a chemical reaction (luciferin and luciferase). Researchers estimate most animals living in the open midwater can make light. Uses include camouflage (counter-illumination), luring prey, warning and communication.',
    },
    tag: 'real',
    experience: 'glow-lab',
    sources: ['mbari', 'noaa-oe'],
  },
  {
    id: 'cold-coral',
    depth: 860,
    title: { zh: '深海冷水珊瑚', en: 'Deep cold-water corals' },
    kid: { zh: '在又冷又黑的地方，也有珊瑚礁！', en: 'There are coral reefs even in cold, dark water!' },
    more: {
      zh: '冷水珊瑚不靠阳光，而是用触手捕捉漂过的食物颗粒。它们长得非常慢，有些珊瑚礁已有数千年的历史。',
      en: 'Cold-water corals do not use sunlight; they catch drifting food with their tentacles. They grow very slowly and some reefs are thousands of years old.',
    },
    tag: 'real',
    sources: ['noaa-oe'],
  },
  {
    id: 'snow',
    depth: 1250,
    title: { zh: '海洋雪', en: 'Marine snow' },
    kid: { zh: '看！深海在"下雪"。这些小白点是从上面掉下来的食物碎屑。', en: 'Look! It is "snowing" in the deep. These white flakes are bits of food falling from above.' },
    more: {
      zh: '海洋雪是由死去的浮游生物、粪便颗粒和黏液组成的有机碎屑，缓慢下沉，可能需要几周才能到达海底。它是许多深海生物的重要食物来源，也把碳带到深海。',
      en: 'Marine snow is organic debris (dead plankton, fecal pellets, mucus) that sinks slowly, sometimes taking weeks to reach the seafloor. It feeds much of the deep sea and carries carbon downward.',
    },
    tag: 'real',
    sources: ['noaa-ocean-service', 'mbari'],
  },
  {
    id: 'volcano',
    depth: 1700,
    title: { zh: '海底火山', en: 'Underwater volcanoes' },
    kid: { zh: '海底有很多很多火山，比陆地上还多！', en: 'There are lots and lots of volcanoes under the sea, more than on land!' },
    more: {
      zh: '地球上大部分火山活动发生在海底，尤其是在大洋中脊。海山（海底的山）数量巨大，科学家估计超过十万座，大多数还没被详细探索。',
      en: "Most of Earth's volcanic activity happens underwater, especially along mid-ocean ridges. Scientists estimate there are over 100,000 seamounts, most still unexplored.",
    },
    tag: 'real',
    sources: ['noaa-oe'],
  },
  {
    id: 'vents',
    depth: 2350,
    title: { zh: '热液喷口', en: 'Hydrothermal vents' },
    kid: { zh: '海底的"烟囱"会冒出热热的黑水。这里的动物不靠阳光，靠化学能量生活！', en: 'Chimneys on the seafloor puff out hot, dark water. Animals here live on chemical energy, not sunlight!' },
    more: {
      zh: '1977年科学家用"阿尔文号"在加拉帕戈斯裂谷发现了热液喷口生态系统。细菌利用硫化氢等化学物质制造食物，这叫"化能合成"。管虫、蛤蜊和虾都依赖这些细菌。',
      en: 'In 1977 scientists in the submersible Alvin discovered vent ecosystems at the Galápagos Rift. Bacteria use chemicals such as hydrogen sulfide to make food (chemosynthesis), supporting tube worms, clams and shrimp.',
    },
    tag: 'sim',
    experience: 'vent',
    sources: ['whoi', 'noaa-oe', 'mbari'],
  },
  {
    id: 'whale-fall',
    depth: 3150,
    title: { zh: '鲸落', en: 'Whale fall' },
    kid: { zh: '鲸鱼去世后沉到海底，会变成一个热闹的"餐厅"，养活许多动物很多年。', en: 'When a whale dies and sinks, it becomes a busy "restaurant" that feeds many animals for years.' },
    more: {
      zh: '鲸落会经历几个阶段：先是盲鳗、睡鲨等食腐动物，再是小型动物，最后细菌分解骨头里的油脂，支持一个化能合成群落，可持续数十年。',
      en: 'A whale fall goes through stages: scavengers like hagfish and sleeper sharks, then small animals, and finally bacteria break down fats in the bones, supporting a chemosynthetic community for decades.',
    },
    tag: 'sim',
    experience: 'whale-fall',
    sources: ['mbari', 'noaa-oe'],
  },
  {
    id: 'titanic',
    depth: 3800,
    title: { zh: '泰坦尼克号', en: 'The Titanic' },
    kid: { zh: '一艘很有名的大船躺在这么深的海底。人们用深海机器人去看它。', en: 'A famous big ship rests this deep. People use deep-sea robots to visit it.' },
    more: {
      zh: '泰坦尼克号1912年沉没，1985年由罗伯特·巴拉德和法国团队找到。微生物正在慢慢"吃掉"船身的铁，形成像冰柱一样的"锈柱"。',
      en: 'The Titanic sank in 1912 and was found in 1985 by Robert Ballard and a French team. Microbes are slowly consuming its iron, forming icicle-like "rusticles".',
    },
    tag: 'real',
    sources: ['noaa-oe', 'whoi'],
  },
  {
    id: 'robots',
    depth: 4600,
    title: { zh: '深海机器人', en: 'Deep-sea robots' },
    kid: { zh: '科学家派遥控机器人到深海，用摄像机和机械手帮我们探索！', en: 'Scientists send remote-controlled robots with cameras and robot arms to explore for us!' },
    more: {
      zh: '遥控潜水器（ROV）通过长长的缆绳连接船只，自主潜航器（AUV）则自己按程序航行。我们对月球表面的了解，比对深海海底的了解还要详细。',
      en: 'ROVs are tethered to a ship by a long cable; AUVs navigate on their own. We have more detailed maps of the Moon than of much of the deep seafloor.',
    },
    tag: 'real',
    sources: ['mbari', 'noaa-oe', 'whoi'],
  },
  {
    id: 'plain',
    depth: 5300,
    title: { zh: '深海平原', en: 'Abyssal plains' },
    kid: { zh: '这里是一大片平平的软泥地，比所有陆地加起来还要大！', en: 'This is a huge, flat, muddy plain, bigger than all the land put together!' },
    more: {
      zh: '深海平原覆盖了大约一半以上的地球表面。它们大多铺满了细软的沉积物，有些地方散布着土豆大小的多金属结核，这些结核生长得极其缓慢。',
      en: "Abyssal plains cover more than half of Earth's surface. They are mostly soft sediment, and in places are scattered with potato-sized polymetallic nodules that grow extremely slowly.",
    },
    tag: 'real',
    sources: ['noaa-oe'],
  },
  {
    id: 'trench',
    depth: 6400,
    title: { zh: '马里亚纳海沟', en: 'The Mariana Trench' },
    kid: { zh: '海沟是海底又长又深的大裂缝。马里亚纳海沟是最深的一条！', en: 'Trenches are long, deep cracks in the seafloor. The Mariana Trench is the deepest one!' },
    more: {
      zh: '海沟形成于一块构造板块俯冲到另一块下面的地方。马里亚纳海沟长约2,500公里，位于西太平洋。',
      en: 'Trenches form where one tectonic plate dives beneath another. The Mariana Trench is about 2,500 km long, in the western Pacific.',
    },
    tag: 'real',
    experience: 'everest',
    sources: ['noaa-oe', 'noaa-ocean-service'],
  },
];
