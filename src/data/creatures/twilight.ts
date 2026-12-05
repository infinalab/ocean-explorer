import type { Creature } from '../schema';

/**
 * Twilight (mesopelagic) zone: displayDepth 200–999 m.
 * Many animals here migrate toward the surface at night; `depth.typical`
 * refers to their normal (mostly daytime) habitat range.
 */
export const TWILIGHT: Creature[] = [
  {
    id: 'coelacanth',
    category: 'fish',
    name: { zh: '腔棘鱼', en: 'Coelacanth' },
    scientific: 'Latimeria chalumnae',
    depth: {
      typical: [100, 500],
      observed: [100, 700],
    },
    displayDepth: 205,
    size: { lengthM: [1.5, 2], maxM: 2 },
    diet: { zh: '鱼类和头足类', en: 'Fish and cephalopods' },
    distribution: {
      zh: '西印度洋，科摩罗群岛、南非和莫桑比克一带的深海岩壁洞穴',
      en: 'Western Indian Ocean: rocky slopes and caves near the Comoros, South Africa and Mozambique',
    },
    adaptations: [
      { zh: '肉质的鳍像小腿一样交替摆动，慢慢“踱步”游泳', en: 'Fleshy, limb-like fins move in an alternating pattern as it drifts and swims slowly' },
      { zh: '白天躲在洞穴里休息，晚上出来觅食', en: 'Rests in caves by day and comes out to feed at night' },
    ],
    kidLine: {
      zh: '人们曾经以为我早就消失了，可我还在海里游呢！',
      en: 'People thought I was gone forever, but I am still swimming!',
    },
    facts: [
      {
        zh: '科学家曾以为腔棘鱼在约6600万年前就灭绝了，直到1938年在南非发现了活的个体。',
        en: 'Scientists thought coelacanths died out about 66 million years ago, until a living one was found off South Africa in 1938.',
      },
      {
        zh: '它们可以活到大约100岁，是寿命很长的鱼。',
        en: 'They can live for around 100 years.',
      },
    ],
    art: {
      plan: 'fish',
      variant: 'coelacanth',
      elongation: 3.2,
      tail: 'round',
      dorsal: 'normal',
      pattern: 'spots',
      mouth: 'normal',
      eye: 'big',
      palette: { body: '#2f4a6b', belly: '#3d5a7d', accent: '#e8eef5', fin: '#26405e' },
    },
    sources: ['fishbase', 'nhm', 'worms'],
  },
  {
    id: 'sea-angel',
    category: 'mollusc',
    name: { zh: '海天使', en: 'Sea Angel' },
    scientific: 'Clione limacina',
    depth: {
      typical: [0, 500],
    },
    displayDepth: 240,
    size: { lengthM: 0.03, note: { zh: '在极地海域可长到约5厘米', en: 'can reach about 5 cm in polar waters' } },
    diet: { zh: '几乎只吃海蝴蝶（一种小海螺）', en: 'Almost only sea butterflies (tiny swimming snails)' },
    distribution: { zh: '北冰洋和北大西洋、北太平洋的冷水海域', en: 'Cold waters of the Arctic, North Atlantic and North Pacific' },
    adaptations: [
      { zh: '用两片像翅膀一样的“小翼”在水中扇动飞行', en: 'Flaps two wing-like lobes to "fly" through the water' },
      { zh: '可以很长时间不吃东西，熬过食物稀少的季节', en: 'Can go many months without eating when food is scarce' },
    ],
    kidLine: {
      zh: '我拍着小翅膀，在海里飞来飞去！',
      en: 'I flap my little wings to fly through the sea!',
    },
    facts: [
      {
        zh: '海天使其实是一种没有壳的海螺。',
        en: 'A sea angel is actually a sea snail with no shell.',
      },
      {
        zh: '它的身体几乎透明，可以看见里面橙红色的内脏。',
        en: 'Its body is nearly see-through, so you can spot its orange-red insides.',
      },
    ],
    art: {
      plan: 'shell',
      variant: 'sea-angel',
      translucent: true,
      palette: { body: '#e9f3f8', accent: '#ff7a45', fin: '#f4f9fc' },
    },
    behavior: 'spin',
    sources: ['mba', 'sealifebase', 'worms'],
  },
  {
    id: 'chambered-nautilus',
    category: 'cephalopod',
    name: { zh: '鹦鹉螺', en: 'Chambered Nautilus' },
    scientific: 'Nautilus pompilius',
    depth: {
      typical: [100, 500],
      observed: [0, 700],
    },
    displayDepth: 275,
    size: { lengthM: 0.2, note: { zh: '壳的直径', en: 'shell diameter' } },
    diet: { zh: '虾、蟹和海底的动物残骸', en: 'Shrimp, crabs and dead animals on the seafloor' },
    distribution: { zh: '印度洋—西太平洋热带海域的珊瑚礁斜坡', en: 'Tropical Indo-West Pacific, along steep coral reef slopes' },
    adaptations: [
      { zh: '壳里分成许多小房间，靠调节里面的气体和液体来上浮或下沉', en: 'Its shell has many chambers; it adjusts gas and liquid inside them to rise or sink' },
      { zh: '用约90条没有吸盘的触手抓取食物', en: 'Uses around 90 sucker-less tentacles to grab food' },
    ],
    kidLine: {
      zh: '我住在一个漂亮的螺旋小房子里！',
      en: 'I live inside a beautiful spiral shell house!',
    },
    facts: [
      {
        zh: '鹦鹉螺的祖先在恐龙出现以前就已经生活在海洋里了。',
        en: 'Nautilus relatives were swimming in the oceans long before the dinosaurs.',
      },
      {
        zh: '它和章鱼、乌贼是亲戚，但它有一个硬硬的外壳。',
        en: 'It is a cousin of octopuses and squid, but it keeps a hard outer shell.',
      },
    ],
    art: {
      plan: 'shell',
      variant: 'nautilus',
      palette: { body: '#f5ece0', accent: '#b5562f', fin: '#e8c9a8' },
    },
    foods: ['carrion', 'seals', 'seagrass'],
    star: true,
    sources: ['mba', 'noaa-oe', 'sealifebase'],
  },
  {
    id: 'firefly-squid',
    category: 'cephalopod',
    name: { zh: '萤火鱿', en: 'Firefly Squid' },
    scientific: 'Watasenia scintillans',
    depth: {
      typical: [200, 600],
    },
    displayDepth: 310,
    size: { lengthM: 0.07, note: { zh: '外套膜长度', en: 'mantle length' } },
    diet: { zh: '小鱼、小虾和浮游动物', en: 'Small fish, shrimp and zooplankton' },
    distribution: { zh: '日本周边的西北太平洋，春季在富山湾大量聚集', en: 'Northwest Pacific around Japan; gathers in Toyama Bay in spring' },
    adaptations: [
      { zh: '全身有许多发光器，发出蓝色的光', en: 'Covered in light organs that glow blue' },
      { zh: '腹部的光可以和上方的微光融为一体，让自己不留下影子', en: 'Belly lights blend with dim light from above, hiding its shadow' },
    ],
    kidLine: {
      zh: '我身上有好多蓝色的小灯，一闪一闪的！',
      en: 'I am covered in tiny blue lights that twinkle!',
    },
    facts: [
      {
        zh: '每年春天，成千上万只萤火鱿来到日本富山湾产卵，让海水闪着蓝光。',
        en: 'Every spring, huge numbers come to Toyama Bay in Japan to spawn, making the water sparkle blue.',
      },
      {
        zh: '它是少数被认为能看见颜色的乌贼之一。',
        en: 'It is one of the few squids thought to be able to see colour.',
      },
    ],
    art: {
      plan: 'squid',
      variant: 'firefly',
      glow: true,
      palette: { body: '#5a3b5e', accent: '#8a5a8f', fin: '#4a3150', glow: '#4fc3ff' },
    },
    behavior: 'squid-ink',
    sources: ['sealifebase', 'worms', 'nat-geo'],
  },
  {
    id: 'hatchetfish',
    category: 'fish',
    name: { zh: '银斧鱼', en: 'Deep-sea Hatchetfish' },
    scientific: 'Argyropelecus (several species)',
    depth: {
      typical: [200, 600],
      observed: [100, 1500],
    },
    displayDepth: 345,
    size: { lengthM: [0.04, 0.08] },
    diet: { zh: '桡足类等小型浮游动物', en: 'Copepods and other tiny zooplankton' },
    distribution: { zh: '全世界温暖和温带的大洋', en: 'Warm and temperate oceans worldwide' },
    adaptations: [
      { zh: '腹部的发光器朝下发光，抹去自己的影子', en: 'Downward-pointing belly lights erase its silhouette' },
      { zh: '一双朝上看的大眼睛，寻找上方的猎物影子', en: 'Large upward-facing eyes spot the shadows of prey above' },
    ],
    kidLine: {
      zh: '我的肚子会发光，这样谁也看不见我的影子！',
      en: 'My tummy glows so nobody can see my shadow!',
    },
    facts: [
      {
        zh: '它的身体又薄又亮，像一把银色的小斧头。',
        en: 'Its thin, shiny body looks like a little silver hatchet.',
      },
      {
        zh: '银色的身体像镜子一样，可以反射周围的光来隐身。',
        en: 'Its mirror-like silver sides reflect light to help it hide.',
      },
    ],
    art: {
      plan: 'fish',
      variant: 'hatchet',
      elongation: 1.6,
      tail: 'fork',
      dorsal: 'normal',
      mouth: 'big',
      eye: 'big',
      photophores: true,
      glow: true,
      palette: { body: '#c7d3de', belly: '#9fb2c4', accent: '#7d8fa3', fin: '#dfe8ef', glow: '#6fd8ff' },
    },
    behavior: 'glow-flash',
    sources: ['fishbase', 'si-ocean', 'noaa-oe'],
  },
  {
    id: 'velvet-belly-lantern-shark',
    category: 'shark-ray',
    name: { zh: '黑腹乌鲨（灯笼鲨）', en: 'Velvet Belly Lantern Shark' },
    scientific: 'Etmopterus spinax',
    depth: {
      typical: [200, 500],
      observed: [70, 2490],
    },
    displayDepth: 380,
    size: { lengthM: 0.45, maxM: 0.6 },
    diet: { zh: '小鱼、虾和乌贼', en: 'Small fish, shrimp and squid' },
    distribution: { zh: '东大西洋（从挪威到非洲西部）和地中海', en: 'Eastern Atlantic (Norway to West Africa) and the Mediterranean' },
    adaptations: [
      { zh: '腹部有发光器，发出蓝光来隐藏自己的影子', en: 'Belly photophores glow blue to hide its shadow' },
      { zh: '背鳍前有发光的小刺，可能用来提醒敌人“别吃我”', en: 'Glowing spines near its dorsal fins may warn predators to stay away' },
    ],
    kidLine: {
      zh: '我是一条会发光的小鲨鱼！',
      en: 'I am a little shark that glows!',
    },
    facts: [
      {
        zh: '它是一种很小的鲨鱼，长大后还不到半米长。',
        en: 'It is a tiny shark, usually less than half a metre long as an adult.',
      },
      {
        zh: '灯笼鲨是少数会自己发光的鲨鱼。',
        en: 'Lantern sharks are among the few sharks that make their own light.',
      },
    ],
    art: {
      plan: 'shark',
      variant: 'lantern',
      glow: true,
      palette: { body: '#3a3f4a', belly: '#111318', fin: '#2d3139', glow: '#5fb8ff' },
    },
    behavior: 'glow-flash',
    sources: ['fishbase', 'worms'],
  },
  {
    id: 'humboldt-squid',
    category: 'cephalopod',
    name: { zh: '茎柔鱼（洪堡鱿鱼）', en: 'Humboldt Squid' },
    scientific: 'Dosidicus gigas',
    depth: {
      typical: [200, 700],
      observed: [0, 1200],
    },
    displayDepth: 415,
    size: {
      lengthM: [1, 1.5],
      note: { zh: '外套膜长度，最长约1.5米', en: 'mantle length, up to about 1.5 m' },
    },
    diet: { zh: '灯笼鱼等小鱼、甲壳类和其他乌贼', en: 'Lanternfish and other small fish, crustaceans and other squid' },
    distribution: { zh: '东太平洋，从智利到加利福尼亚', en: 'Eastern Pacific, from Chile to California' },
    adaptations: [
      { zh: '可以快速改变皮肤颜色，红白闪烁', en: 'Can rapidly flash its skin between red and white' },
      { zh: '能在氧气很少的水层里生活', en: 'Tolerates low-oxygen water layers' },
    ],
    kidLine: {
      zh: '我会一下子变红、一下子变白！',
      en: 'I can flash red and then white, super fast!',
    },
    facts: [
      {
        zh: '它们常常成群结队游动，有时一群有上千只。',
        en: 'They often swim in large groups, sometimes over a thousand together.',
      },
      {
        zh: '白天待在深水里，晚上游到浅一些的地方觅食。',
        en: 'They stay deep by day and rise toward the surface at night to feed.',
      },
    ],
    art: {
      plan: 'squid',
      variant: 'humboldt',
      palette: { body: '#b8323a', accent: '#f0d5d0', fin: '#9a2a31' },
    },
    behavior: 'squid-ink',
    sources: ['mbari', 'noaa-fisheries', 'mba'],
  },
  {
    id: 'greenland-shark',
    category: 'shark-ray',
    name: { zh: '格陵兰鲨', en: 'Greenland Shark' },
    scientific: 'Somniosus microcephalus',
    depth: {
      typical: [200, 700],
      observed: [0, 2200],
    },
    displayDepth: 450,
    size: { lengthM: [3, 5], note: { zh: '生长非常缓慢', en: 'grows very slowly' } },
    diet: { zh: '鱼类，也吃动物残骸', en: 'Fish, and also scavenges dead animals' },
    distribution: { zh: '北大西洋和北冰洋的寒冷海域', en: 'Cold waters of the North Atlantic and Arctic Ocean' },
    adaptations: [
      { zh: '在接近冰点的冷水中慢慢游动，节省能量', en: 'Swims very slowly in near-freezing water, saving energy' },
      { zh: '身体里的特殊物质帮助它在冷水和高压中生活', en: 'Special chemicals in its body help it cope with cold and pressure' },
    ],
    kidLine: {
      zh: '我游得很慢很慢，可我能活好几百年！',
      en: 'I swim very slowly, but I can live for hundreds of years!',
    },
    facts: [
      {
        zh: '2016年的一项研究估计，格陵兰鲨可以活到至少约270岁，可能更久，是已知寿命最长的脊椎动物。',
        en: 'A 2016 study estimated Greenland sharks live at least about 270 years, maybe much longer: the longest-lived vertebrate known.',
      },
      {
        zh: '它们通常要到大约150岁才长大成年。',
        en: 'They may not become adults until around 150 years old.',
      },
    ],
    art: {
      plan: 'shark',
      variant: 'greenland',
      palette: { body: '#5b6066', belly: '#6e747b', fin: '#4a4f55' },
    },
    foods: ['fish', 'seagrass', 'coral'],
    star: true,
    uncertain: {
      zh: '格陵兰鲨的确切寿命仍有不确定性，研究估计的范围很宽。',
      en: 'Their exact lifespan is still uncertain; published estimates span a wide range.',
    },
    sources: ['fishbase', 'noaa-oe', 'nhm'],
  },
  {
    id: 'lanternfish',
    category: 'fish',
    name: { zh: '灯笼鱼', en: 'Lanternfish' },
    scientific: 'Myctophidae (many species)',
    depth: {
      typical: [200, 1000],
      observed: [0, 2000],
    },
    displayDepth: 485,
    size: { lengthM: [0.03, 0.15] },
    diet: { zh: '桡足类、磷虾等浮游动物', en: 'Copepods, krill and other zooplankton' },
    distribution: { zh: '世界各大洋', en: 'All the world\'s oceans' },
    adaptations: [
      { zh: '身上排列着发光器，每个种类的光点图案都不一样', en: 'Rows of light organs; each species has its own light pattern' },
      { zh: '每天晚上游到浅水觅食，天亮前回到深处', en: 'Swims up to feed every night and returns to the deep before dawn' },
    ],
    kidLine: {
      zh: '每天晚上，我都会游上去吃晚饭！',
      en: 'Every night I swim up high to eat my dinner!',
    },
    facts: [
      {
        zh: '灯笼鱼是深海里数量最多的鱼类之一，是很多鲸、海豹和鱼的重要食物。',
        en: 'Lanternfish are among the most abundant deep-sea fish and feed many whales, seals and fish.',
      },
      {
        zh: '它们每天的上下迁移，是地球上规模最大的动物迁徙之一。',
        en: 'Their daily up-and-down journey is part of one of the biggest animal migrations on Earth.',
      },
    ],
    art: {
      plan: 'fish',
      elongation: 4,
      tail: 'fork',
      dorsal: 'normal',
      mouth: 'big',
      eye: 'big',
      photophores: true,
      glow: true,
      palette: { body: '#3c4d63', belly: '#a8b7c7', accent: '#9fb0c2', fin: '#2f3e52', glow: '#7fe3ff' },
    },
    behavior: 'glow-flash',
    foods: ['plankton', 'seals', 'coral'],
    sources: ['si-ocean', 'noaa-oe', 'fishbase'],
  },
  {
    id: 'glass-octopus',
    category: 'cephalopod',
    name: { zh: '玻璃章鱼', en: 'Glass Octopus' },
    scientific: 'Vitreledonella richardi',
    depth: {
      typical: [0, 1000],
    },
    displayDepth: 520,
    size: { lengthM: 0.45, note: { zh: '包括腕的总长', en: 'total length including arms' } },
    diet: { zh: '了解很少，可能吃小型甲壳类', en: 'Poorly known; probably small crustaceans' },
    distribution: { zh: '全世界热带和亚热带的大洋深水区', en: 'Open tropical and subtropical oceans worldwide' },
    adaptations: [
      { zh: '身体几乎完全透明，只有眼睛和消化腺看得见', en: 'Almost completely transparent; only its eyes and digestive gland show' },
      { zh: '细长的眼睛能减少从下面看上来的影子', en: 'Its long, narrow eyes cast a smaller shadow when seen from below' },
    ],
    kidLine: {
      zh: '我像玻璃一样透明，你能找到我吗？',
      en: 'I am clear like glass. Can you find me?',
    },
    facts: [
      {
        zh: '玻璃章鱼很少被人看到，科学家主要从渔网和深海机器人拍摄的影像中认识它。',
        en: 'It is rarely seen; scientists know it mainly from nets and deep-sea robot videos.',
      },
    ],
    art: {
      plan: 'octopus',
      variant: 'glass',
      translucent: true,
      palette: { body: '#e6f2f7', accent: '#c9a24a', fin: '#d6eaf2' },
    },
    uncertain: {
      zh: '这种章鱼很少被观察到，它的生活习性和深度范围了解有限。',
      en: 'Rarely observed; its habits and depth range are poorly known.',
    },
    sources: ['sealifebase', 'schmidt', 'worms'],
  },
  {
    id: 'northern-elephant-seal',
    category: 'mammal',
    name: { zh: '北象海豹', en: 'Northern Elephant Seal' },
    scientific: 'Mirounga angustirostris',
    depth: {
      typical: [300, 800],
      record: {
        m: 1700,
        note: {
          zh: '有记录显示雌性下潜超过1700米（2012年报道）',
          en: 'Females have been recorded diving deeper than 1,700 m (reported 2012)',
        },
      },
    },
    displayDepth: 555,
    size: {
      lengthM: [3, 4.5],
      note: { zh: '雄性远大于雌性', en: 'males are much bigger than females' },
    },
    diet: { zh: '乌贼和鱼类', en: 'Squid and fish' },
    distribution: { zh: '东北太平洋，从墨西哥到阿拉斯加', en: 'Northeast Pacific, from Mexico to Alaska' },
    adaptations: [
      { zh: '血液和肌肉能储存大量氧气，一次潜水可达二十多分钟甚至更久', en: 'Blood and muscles store lots of oxygen for dives of 20 minutes or more' },
      { zh: '在海上几乎不停地一次接一次潜水，中间只在水面短暂休息', en: 'At sea it dives almost non-stop, resting only briefly at the surface' },
    ],
    kidLine: {
      zh: '我屏住呼吸，可以潜到很深很深的地方！',
      en: 'I hold my breath and dive really, really deep!',
    },
    facts: [
      {
        zh: '雄性有一个像大象鼻子一样的大鼻子，用来发出响亮的叫声。',
        en: 'Males have a big trunk-like nose that helps make loud calls.',
      },
      {
        zh: '它们在海上可以连续几个月几乎一直在潜水。',
        en: 'They can spend months at sea, diving almost all the time.',
      },
    ],
    art: {
      plan: 'pinniped',
      variant: 'elephant-seal',
      palette: { body: '#7a6a58', belly: '#9a8a76', fin: '#5f5244' },
    },
    sound: 'seal-bark',
    foods: ['fish', 'coral', 'seagrass'],
    sources: ['noaa-fisheries', 'mba'],
  },
  {
    id: 'football-fish',
    category: 'fish',
    name: { zh: '足球鱼', en: 'Atlantic Footballfish' },
    scientific: 'Himantolophus groenlandicus',
    depth: {
      typical: [200, 800],
      observed: [200, 1830],
    },
    displayDepth: 590,
    size: {
      lengthM: [0.3, 0.45],
      note: { zh: '雌性；雄性只有几厘米长', en: 'females; males are only a few centimetres long' },
    },
    diet: { zh: '鱼类、乌贼和甲壳类', en: 'Fish, squid and crustaceans' },
    distribution: { zh: '大西洋的深水区，从格陵兰到南大西洋', en: 'Deep Atlantic waters, from Greenland to the South Atlantic' },
    adaptations: [
      { zh: '头上有一根带发光“诱饵”的钓竿', en: 'A fishing rod on its head ends in a glowing lure' },
      { zh: '圆滚滚的身体像一个小足球', en: 'Its round body is shaped like a small football' },
    ],
    kidLine: {
      zh: '我圆圆的，像一个会发光的小足球！',
      en: 'I am round like a little glowing football!',
    },
    facts: [
      {
        zh: '它是一种鮟鱇鱼，诱饵里的光来自共生的发光细菌。',
        en: 'It is a kind of anglerfish; the light in its lure comes from glowing bacteria living inside it.',
      },
    ],
    art: {
      plan: 'angler',
      variant: 'football',
      glow: true,
      palette: { body: '#2a2422', belly: '#3a302c', fin: '#1f1a18', glow: '#9ff5ff' },
    },
    behavior: 'angler-lure',
    sources: ['fishbase', 'worms'],
  },
  {
    id: 'bluntnose-sixgill-shark',
    category: 'shark-ray',
    name: { zh: '灰六鳃鲨', en: 'Bluntnose Sixgill Shark' },
    scientific: 'Hexanchus griseus',
    depth: {
      typical: [180, 1100],
      observed: [0, 2500],
    },
    displayDepth: 625,
    size: { lengthM: [3.5, 4.8], maxM: 4.8 },
    diet: { zh: '鱼类、鳐鱼、乌贼和动物残骸', en: 'Fish, rays, squid and dead animals' },
    distribution: { zh: '世界各地温带和热带海域', en: 'Temperate and tropical seas worldwide' },
    adaptations: [
      { zh: '有六对鳃裂，比大多数鲨鱼多一对', en: 'Has six pairs of gill slits, one more than most sharks' },
      { zh: '绿色的大眼睛适合在昏暗的深水中看东西', en: 'Large green eyes help it see in dim deep water' },
    ],
    kidLine: {
      zh: '大多数鲨鱼有五条鳃缝，我有六条！',
      en: 'Most sharks have five gill slits, but I have six!',
    },
    facts: [
      {
        zh: '六鳃鲨的家族非常古老，它们的亲戚在恐龙时代以前就出现了。',
        en: 'Sixgill sharks belong to a very ancient family that is older than the dinosaurs.',
      },
      {
        zh: '它们白天待在深水里，晚上游到浅一些的地方觅食。',
        en: 'They stay deep by day and move shallower at night to feed.',
      },
    ],
    art: {
      plan: 'shark',
      variant: 'sixgill',
      palette: { body: '#6a6458', belly: '#8a8478', fin: '#575146' },
    },
    sources: ['fishbase', 'noaa-oe'],
  },
  {
    id: 'barreleye',
    category: 'fish',
    name: { zh: '管眼鱼', en: 'Barreleye' },
    scientific: 'Macropinna microstoma',
    depth: {
      typical: [600, 800],
    },
    displayDepth: 660,
    size: { lengthM: 0.15 },
    diet: { zh: '小型甲壳类和水母', en: 'Small crustaceans and jellies' },
    distribution: { zh: '北太平洋的亚北极和温带海域', en: 'Subarctic and temperate North Pacific' },
    adaptations: [
      { zh: '头顶是透明的，像一个玻璃罩', en: 'Has a transparent, dome-shaped head' },
      { zh: '绿色的管状眼睛可以向上看，也可以转向前方', en: 'Green tube-shaped eyes look upward and can rotate forward' },
    ],
    kidLine: {
      zh: '我的头是透明的，眼睛藏在里面！',
      en: 'My head is see-through and my eyes are inside!',
    },
    facts: [
      {
        zh: '它头上那两个像眼睛的小点其实是鼻孔，真正的眼睛是头里绿色的管子。',
        en: 'The two dots that look like eyes are actually nostrils; its real eyes are the green tubes inside its head.',
      },
      {
        zh: '2009年，MBARI的科学家首次拍到活体管眼鱼转动眼睛的样子。',
        en: 'In 2009, MBARI scientists first showed how a living barreleye rotates its eyes.',
      },
    ],
    art: {
      plan: 'fish',
      variant: 'barreleye',
      elongation: 3,
      tail: 'fork',
      dorsal: 'normal',
      mouth: 'small',
      eye: 'tube',
      palette: { body: '#3b3a3f', belly: '#4a494f', accent: '#5dd36a', fin: '#a9b8c4' },
    },
    foods: ['plankton', 'seals', 'seagrass'],
    star: true,
    sources: ['mbari', 'mba'],
  },
  {
    id: 'comb-jelly',
    category: 'other',
    name: { zh: '栉水母', en: 'Comb Jelly' },
    scientific: 'Bathocyroe fosteri',
    depth: {
      typical: [500, 2000],
    },
    displayDepth: 695,
    size: { lengthM: 0.05 },
    diet: { zh: '小型甲壳类等浮游动物', en: 'Small crustaceans and other zooplankton' },
    distribution: { zh: '世界各大洋的中层和深层水域', en: 'Midwater and deep waters of oceans worldwide' },
    adaptations: [
      { zh: '用八排像梳子一样的纤毛划水前进', en: 'Swims by beating eight rows of comb-like cilia' },
      { zh: '身体呈红色或透明，在深海中不易被发现', en: 'Red or clear body parts are hard to see in the deep' },
    ],
    kidLine: {
      zh: '我游泳的时候，身上会闪出彩虹！',
      en: 'When I swim, rainbows ripple along my body!',
    },
    facts: [
      {
        zh: '栉水母不是真正的水母，它们属于一个独立的动物类群。',
        en: 'Comb jellies are not true jellyfish; they belong to their own animal group.',
      },
      {
        zh: '身上的彩虹光是纤毛把光线散射开形成的，并不是它自己发出的光。',
        en: 'The rainbow colours come from tiny moving cilia scattering light, not from glowing.',
      },
    ],
    art: {
      plan: 'comb',
      variant: 'lobed',
      translucent: true,
      palette: { body: '#f2dfe6', accent: '#d8455a', fin: '#9fe7ff' },
    },
    behavior: 'comb-rainbow',
    foods: ['plankton', 'seals', 'seagrass'],
    star: true,
    uncertain: {
      zh: '深海栉水母非常脆弱，很难采集，它们的深度范围估计各不相同。',
      en: 'Deep-sea comb jellies are very fragile and hard to collect; depth estimates vary.',
    },
    sources: ['mbari', 'noaa-oe', 'worms'],
  },
  {
    id: 'cockeyed-squid',
    category: 'cephalopod',
    name: { zh: '斜眼乌贼', en: 'Cockeyed Squid' },
    scientific: 'Histioteuthis heteropsis',
    depth: {
      typical: [200, 1000],
    },
    displayDepth: 730,
    size: { lengthM: 0.1, note: { zh: '外套膜长度', en: 'mantle length' } },
    diet: { zh: '小鱼和甲壳类', en: 'Small fish and crustaceans' },
    distribution: { zh: '东太平洋', en: 'Eastern Pacific' },
    adaptations: [
      { zh: '一只大眼睛向上看昏暗的阳光，一只小眼睛向下找生物光', en: 'One big eye looks up into dim sunlight; one small eye looks down for glowing animals' },
      { zh: '身上布满发光器', en: 'Its body is dotted with light organs' },
    ],
    kidLine: {
      zh: '我一只眼睛大，一只眼睛小！',
      en: 'I have one big eye and one little eye!',
    },
    facts: [
      {
        zh: '它的大眼睛常常是黄绿色的，可能有助于分辨猎物发出的光。',
        en: 'Its big eye is often yellowish, which may help it pick out the glow of prey.',
      },
    ],
    art: {
      plan: 'squid',
      variant: 'cockeyed',
      glow: true,
      palette: { body: '#a3263a', accent: '#f3d36b', fin: '#8a1f31', glow: '#6fd8ff' },
    },
    behavior: 'squid-ink',
    sources: ['mbari', 'mba'],
  },
  {
    id: 'glass-squid',
    category: 'cephalopod',
    name: { zh: '玻璃乌贼', en: 'Glass Squid' },
    scientific: 'Cranchiidae (several species)',
    depth: {
      typical: [200, 1000],
    },
    displayDepth: 765,
    size: { lengthM: [0.1, 0.3], note: { zh: '外套膜长度，因种类而异', en: 'mantle length; varies by species' } },
    diet: { zh: '小型甲壳类和浮游动物', en: 'Small crustaceans and zooplankton' },
    distribution: { zh: '世界各大洋', en: 'Oceans worldwide' },
    adaptations: [
      { zh: '身体透明，让捕食者很难发现', en: 'A transparent body makes it hard for predators to spot' },
      { zh: '身体里充满含氨的液体，帮助它在水中漂浮', en: 'A chamber of ammonia-rich fluid helps it float' },
      { zh: '眼睛下方有发光器，可以抹去眼睛的影子', en: 'Light organs under its eyes hide their shadows' },
    ],
    kidLine: {
      zh: '我透明得像一个小玻璃杯！',
      en: 'I am as clear as a little glass!',
    },
    facts: [
      {
        zh: '有些玻璃乌贼受到惊吓时会把身体缩成一个球，把头和腕藏进去。',
        en: 'Some glass squids pull their head and arms inside and curl into a ball when startled.',
      },
    ],
    art: {
      plan: 'squid',
      variant: 'glass',
      translucent: true,
      glow: true,
      palette: { body: '#e8f1f5', accent: '#c58a4a', fin: '#d3e6ee', glow: '#9ff0ff' },
    },
    behavior: 'squid-ink',
    sources: ['mbari', 'noaa-oe', 'worms'],
  },
  {
    id: 'giant-siphonophore',
    category: 'jelly',
    name: { zh: '巨型管水母', en: 'Giant Siphonophore' },
    scientific: 'Praya dubia',
    depth: {
      typical: [700, 1000],
    },
    displayDepth: 800,
    size: {
      lengthM: [40, 50],
      note: { zh: '整个群体的长度（估计值）', en: 'length of the whole colony (estimated)' },
    },
    diet: { zh: '小型甲壳类和小鱼', en: 'Small crustaceans and small fish' },
    distribution: { zh: '世界各大洋的深水区', en: 'Deep waters of oceans worldwide' },
    adaptations: [
      { zh: '由许多小个体连成一条长链，每个个体分工不同', en: 'Made of many small linked individuals, each with its own job' },
      { zh: '展开长长的触手像一张帘子，捕捉漂过的猎物', en: 'Spreads long tentacles like a curtain to catch drifting prey' },
      { zh: '能发出蓝色的生物光', en: 'Can glow with blue bioluminescence' },
    ],
    kidLine: {
      zh: '我是由好多小伙伴连在一起组成的长长队伍！',
      en: 'I am a long line made of lots of little buddies joined together!',
    },
    facts: [
      {
        zh: '巨型管水母可以比蓝鲸还长，是地球上最长的动物之一。',
        en: 'A giant siphonophore can be longer than a blue whale: one of the longest animals on Earth.',
      },
    ],
    art: {
      plan: 'siphonophore',
      translucent: true,
      glow: true,
      palette: { body: '#f0f6f8', accent: '#e8a0a0', fin: '#dfeef3', glow: '#5fb8ff' },
    },
    behavior: 'glow-flash',
    uncertain: {
      zh: '它的长度很难测量，常见的说法是40到50米。',
      en: 'Its length is hard to measure; figures of 40–50 m are commonly cited.',
    },
    sources: ['mbari', 'sealifebase'],
  },
  {
    id: 'sloane-viperfish',
    category: 'fish',
    name: { zh: '蝰鱼', en: 'Sloane\'s Viperfish' },
    scientific: 'Chauliodus sloani',
    depth: {
      typical: [200, 1000],
      observed: [0, 4700],
    },
    displayDepth: 835,
    size: { lengthM: 0.3, maxM: 0.35 },
    diet: { zh: '小鱼和甲壳类', en: 'Small fish and crustaceans' },
    distribution: { zh: '全世界温暖和温带的大洋', en: 'Warm and temperate oceans worldwide' },
    adaptations: [
      { zh: '长长的牙齿像针一样，嘴巴闭上时牙齿露在外面', en: 'Long needle-like teeth stick out even when its mouth is closed' },
      { zh: '背鳍上的长鳍条末端有发光器', en: 'A long ray on its back fin has a light organ at the tip' },
      { zh: '身上有一排排发光器', en: 'Rows of light organs along its body' },
    ],
    kidLine: {
      zh: '我的牙齿长得太长了，嘴巴都合不上啦！',
      en: 'My teeth are so long they stick out of my mouth!',
    },
    facts: [
      {
        zh: '和身体比起来，蝰鱼的牙齿是鱼类中最长的之一。',
        en: 'For its body size, the viperfish has some of the longest teeth of any fish.',
      },
      {
        zh: '晚上它会游到浅一些的地方寻找食物。',
        en: 'At night it swims up to shallower water to find food.',
      },
    ],
    art: {
      plan: 'fish',
      elongation: 5.5,
      tail: 'fork',
      dorsal: 'long',
      mouth: 'fangs',
      eye: 'big',
      photophores: true,
      glow: true,
      palette: { body: '#2c3a44', belly: '#1d262d', accent: '#7f97a8', fin: '#22303a', glow: '#6fd8ff' },
    },
    behavior: 'glow-flash',
    sources: ['fishbase', 'si-ocean', 'noaa-oe'],
  },
  {
    id: 'cold-water-coral',
    category: 'other',
    name: { zh: '冷水珊瑚', en: 'Cold-water Coral' },
    scientific: 'Desmophyllum pertusum',
    depth: {
      typical: [200, 1000],
    },
    displayDepth: 870,
    size: {
      lengthM: 1,
      note: { zh: '单个群体高度；珊瑚礁可绵延数千米', en: 'height of one colony; reefs can stretch for kilometres' },
    },
    diet: { zh: '浮游动物和漂落的有机颗粒', en: 'Zooplankton and drifting organic particles' },
    distribution: { zh: '世界各地的深海斜坡和海山，北大西洋尤其多', en: 'Deep slopes and seamounts worldwide, especially the North Atlantic' },
    adaptations: [
      { zh: '不需要阳光，也没有共生藻，靠触手捕捉食物', en: 'Needs no sunlight and has no algae partners; catches food with its tentacles' },
      { zh: '在寒冷黑暗的水中非常缓慢地生长', en: 'Grows very slowly in cold, dark water' },
    ],
    kidLine: {
      zh: '我在黑黑的深海里，为好多小动物搭了一座房子！',
      en: 'I build a home for lots of animals in the dark deep sea!',
    },
    facts: [
      {
        zh: '这种珊瑚以前叫“深水珊瑚Lophelia pertusa”，它们搭建的礁体可以有几千年的历史。',
        en: 'Once called Lophelia pertusa, this coral builds reefs that can be thousands of years old.',
      },
      {
        zh: '很多鱼、螃蟹和海星都住在冷水珊瑚礁里。',
        en: 'Many fish, crabs and sea stars live on cold-water coral reefs.',
      },
    ],
    art: {
      plan: 'other',
      variant: 'coral',
      palette: { body: '#f2efe8', accent: '#f0a080', fin: '#e8d9c8' },
    },
    sources: ['noaa-oe', 'worms', 'whoi'],
  },
  {
    id: 'giant-oarfish',
    category: 'fish',
    name: { zh: '皇带鱼', en: 'Giant Oarfish' },
    scientific: 'Regalecus glesne',
    depth: {
      typical: [200, 1000],
      observed: [0, 1000],
    },
    displayDepth: 905,
    size: { lengthM: [3, 8], maxM: 8 },
    diet: { zh: '磷虾、小虾和其他浮游动物', en: 'Krill, small shrimp and other zooplankton' },
    distribution: { zh: '世界各地温暖和温带的大洋', en: 'Warm and temperate oceans worldwide' },
    adaptations: [
      { zh: '长长的红色背鳍像丝带一样波动，推动身体前进', en: 'Swims by rippling its long red dorsal fin like a ribbon' },
      { zh: '常常头朝上竖直地悬停在水中', en: 'Often hangs vertically in the water, head up' },
    ],
    kidLine: {
      zh: '我又长又扁，像一条闪闪发亮的银色丝带！',
      en: 'I am long and flat like a shiny silver ribbon!',
    },
    facts: [
      {
        zh: '皇带鱼是世界上最长的硬骨鱼。',
        en: 'The giant oarfish is the longest bony fish in the world.',
      },
      {
        zh: '它们很少被活着看到，有些古老的“海蛇”传说可能就来自它们。',
        en: 'They are rarely seen alive, and some old "sea serpent" stories may come from them.',
      },
    ],
    art: {
      plan: 'eel',
      variant: 'oarfish',
      palette: { body: '#d8dde2', accent: '#5b6b7a', fin: '#d6333f' },
    },
    foods: ['krill', 'seals', 'coral'],
    star: true,
    uncertain: {
      zh: '更长的报道（超过10米）没有得到可靠测量的证实。',
      en: 'Reports of longer individuals (over 10 m) have not been reliably measured.',
    },
    sources: ['fishbase', 'noaa-fisheries', 'si-ocean'],
  },
  {
    id: 'goblin-shark',
    category: 'shark-ray',
    name: { zh: '欧氏尖吻鲛', en: 'Goblin Shark' },
    scientific: 'Mitsukurina owstoni',
    depth: {
      typical: [270, 960],
      observed: [0, 1300],
    },
    displayDepth: 935,
    size: { lengthM: [3, 4] },
    diet: { zh: '深海鱼类、乌贼和甲壳类', en: 'Deep-sea fish, squid and crustaceans' },
    distribution: { zh: '分散分布在大西洋、印度洋和太平洋，日本附近记录较多', en: 'Scattered across the Atlantic, Indian and Pacific oceans; often recorded off Japan' },
    adaptations: [
      { zh: '颌骨可以迅速向前弹出，抓住猎物', en: 'Its jaws can shoot forward quickly to catch prey' },
      { zh: '长长扁扁的吻部能感应猎物发出的微弱电信号', en: 'Its long, flat snout senses the tiny electric signals of prey' },
    ],
    kidLine: {
      zh: '我的嘴巴可以一下子向前伸出去！',
      en: 'My mouth can pop forward all of a sudden!',
    },
    facts: [
      {
        zh: '它粉红色的皮肤其实是透过皮肤看到的血管颜色。',
        en: 'Its pink colour comes from blood vessels showing through its skin.',
      },
      {
        zh: '欧氏尖吻鲛常被称为“活化石”，它的家族非常古老。',
        en: 'It is often called a "living fossil" because its family is very ancient.',
      },
    ],
    art: {
      plan: 'shark',
      variant: 'goblin',
      palette: { body: '#d9a3a0', belly: '#e8c0bc', fin: '#c98e8b' },
    },
    behavior: 'shark-teeth',
    star: true,
    sources: ['fishbase', 'noaa-oe', 'australian-museum'],
  },
  {
    id: 'frilled-shark',
    category: 'shark-ray',
    name: { zh: '皱鳃鲨', en: 'Frilled Shark' },
    scientific: 'Chlamydoselachus anguineus',
    depth: {
      typical: [500, 1000],
      observed: [50, 1570],
    },
    displayDepth: 965,
    size: { lengthM: [1.5, 2], maxM: 2 },
    diet: { zh: '主要吃乌贼，也吃鱼', en: 'Mainly squid, also fish' },
    distribution: { zh: '分散分布在大西洋和太平洋的大陆坡', en: 'Patchy along continental slopes of the Atlantic and Pacific' },
    adaptations: [
      { zh: '身体细长像鳗鱼，可能像蛇一样突然向前冲去捕食', en: 'Its eel-like body may lunge forward like a snake to catch food' },
      { zh: '有300颗左右三叉形的小牙齿，善于抓住滑溜溜的乌贼', en: 'About 300 small three-pointed teeth help grip slippery squid' },
    ],
    kidLine: {
      zh: '我的脖子上有像花边一样的鳃！',
      en: 'I have frilly gills around my neck like lace!',
    },
    facts: [
      {
        zh: '皱鳃鲨的怀孕期可能长达三年多，是已知最长的动物怀孕期之一。',
        en: 'A frilled shark\'s pregnancy may last over three years, one of the longest known.',
      },
    ],
    art: {
      plan: 'shark',
      variant: 'frilled',
      palette: { body: '#5e4f45', belly: '#6e5f55', fin: '#4d4038' },
    },
    uncertain: {
      zh: '它的怀孕期长度来自有限的研究，仍需更多资料。',
      en: 'The pregnancy length comes from limited studies and needs more data.',
    },
    sources: ['fishbase', 'australian-museum', 'worms'],
  },
  {
    id: 'giant-squid',
    category: 'cephalopod',
    name: { zh: '大王乌贼', en: 'Giant Squid' },
    scientific: 'Architeuthis dux',
    depth: {
      typical: [300, 1000],
    },
    displayDepth: 995,
    size: {
      lengthM: [5, 12],
      note: {
        zh: '包括两条长触腕的总长；雌性较大，可达约12–13米',
        en: 'total length including the two long feeding tentacles; females are larger, up to about 12–13 m',
      },
    },
    diet: { zh: '深海鱼类和其他乌贼', en: 'Deep-sea fish and other squid' },
    distribution: { zh: '世界各大洋，常见于新西兰、日本和北大西洋附近', en: 'Oceans worldwide; often found near New Zealand, Japan and the North Atlantic' },
    adaptations: [
      { zh: '眼睛像篮球一样大（直径约27厘米），能在黑暗中看见微弱的光', en: 'Eyes as big as a basketball (about 27 cm across) see faint light in the dark' },
      { zh: '吸盘边缘有锯齿状的环，可以牢牢抓住食物', en: 'Its suckers have toothed rings to hold on to food' },
    ],
    kidLine: {
      zh: '我的眼睛和篮球一样大！',
      en: 'My eyes are as big as a basketball!',
    },
    facts: [
      {
        zh: '2004年，日本科学家第一次在深海中拍到活的大王乌贼。',
        en: 'In 2004, Japanese scientists took the first photos of a live giant squid in the deep sea.',
      },
      {
        zh: '大王乌贼和巨枪乌贼一起，拥有动物界最大的眼睛。',
        en: 'Giant and colossal squids have the largest eyes in the animal kingdom.',
      },
    ],
    art: {
      plan: 'squid',
      variant: 'giant',
      palette: { body: '#b5413a', accent: '#d97a6a', fin: '#9c362f' },
    },
    behavior: 'squid-ink',
    foods: ['fish', 'seagrass', 'coral'],
    star: true,
    uncertain: {
      zh: '活体很少被观察到，真实的深度范围和寿命了解有限。',
      en: 'Rarely seen alive; its true depth range and lifespan are poorly known.',
    },
    sources: ['si-ocean', 'nhm', 'te-papa'],
  },
];
