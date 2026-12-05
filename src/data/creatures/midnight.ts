import type { Creature } from '../schema';

/**
 * Midnight (bathypelagic) zone: displayDepth 1000–3999 m.
 * No sunlight reaches here; nearly all light is bioluminescence.
 */
export const MIDNIGHT: Creature[] = [
  {
    id: 'vampire-squid',
    category: 'cephalopod',
    name: { zh: '吸血乌贼', en: 'Vampire Squid' },
    scientific: 'Vampyroteuthis infernalis',
    depth: {
      typical: [600, 1200],
    },
    displayDepth: 1020,
    size: { lengthM: 0.3, note: { zh: '包括腕的总长', en: 'total length including arms' } },
    diet: { zh: '海洋雪（漂落的有机碎屑）', en: 'Marine snow (drifting bits of organic matter)' },
    distribution: { zh: '世界各地温带和热带大洋的深水区', en: 'Deep temperate and tropical oceans worldwide' },
    adaptations: [
      { zh: '能生活在氧气极少的水层，那里很少有捕食者', en: 'Lives in very low-oxygen water where few predators can follow' },
      { zh: '受到威胁时会喷出一团发蓝光的黏液，而不是墨汁', en: 'When threatened, it releases a cloud of glowing blue mucus instead of ink' },
      { zh: '可以把腕向后翻起来裹住身体，像穿了一件披风', en: 'Can turn its webbed arms over its body like a cloak' },
    ],
    kidLine: {
      zh: '我名字听起来很吓人，其实我只吃海里飘下来的“雪花”！',
      en: 'My name sounds scary, but I only eat the little "snowflakes" that drift down!',
    },
    facts: [
      {
        zh: '吸血乌贼既不是章鱼也不是乌贼，它属于自己独特的一类，是“活化石”。',
        en: 'It is neither a true squid nor an octopus, but the last of its own ancient group.',
      },
      {
        zh: 'MBARI的研究发现，它用黏黏的细丝收集海洋雪来吃。',
        en: 'MBARI research found it gathers marine snow with sticky filaments.',
      },
    ],
    art: {
      plan: 'octopus',
      variant: 'vampire',
      glow: true,
      palette: { body: '#5a1a24', accent: '#2a0c12', fin: '#4a1420', glow: '#5fb8ff' },
    },
    behavior: 'glow-flash',
    foods: ['marine-snow', 'seals', 'seagrass'],
    star: true,
    sources: ['mbari', 'mba', 'noaa-oe'],
  },
  {
    id: 'sperm-whale',
    category: 'mammal',
    name: { zh: '抹香鲸', en: 'Sperm Whale' },
    scientific: 'Physeter macrocephalus',
    depth: {
      typical: [400, 1200],
      record: {
        m: 2000,
        note: {
          zh: '有可靠记录显示下潜超过2000米',
          en: 'Reliably recorded diving deeper than 2,000 m',
        },
      },
    },
    displayDepth: 1100,
    size: {
      lengthM: [11, 16],
      note: { zh: '雌性约11米，雄性约16米', en: 'females about 11 m, males about 16 m' },
    },
    diet: { zh: '主要吃深海乌贼，也吃鱼', en: 'Mostly deep-sea squid, also fish' },
    distribution: { zh: '世界各大洋的深水区', en: 'Deep waters of all oceans' },
    adaptations: [
      { zh: '用响亮的“咔嗒”声进行回声定位，在黑暗中寻找乌贼', en: 'Uses loud clicks to echolocate squid in the dark' },
      { zh: '一次潜水常常持续45分钟到一个小时', en: 'Dives often last 45 minutes to an hour' },
    ],
    kidLine: {
      zh: '我屏住一口气，潜到黑黑的深海去找乌贼吃！',
      en: 'I take one big breath and dive into the dark to find squid!',
    },
    facts: [
      {
        zh: '抹香鲸的大脑是地球上所有动物中最大的。',
        en: 'The sperm whale has the biggest brain of any animal on Earth.',
      },
      {
        zh: '它们的“咔嗒”声是动物发出的最响亮的声音之一。',
        en: 'Their clicks are among the loudest sounds made by any animal.',
      },
    ],
    art: {
      plan: 'cetacean',
      variant: 'sperm',
      palette: { body: '#4a4d55', belly: '#5d6068', fin: '#3d4047' },
    },
    behavior: 'whale-breathe',
    sound: 'sperm-click',
    foods: ['squid', 'seagrass', 'coral'],
    star: true,
    uncertain: {
      zh: '最深的下潜纪录在不同资料中为约2000至2250米。',
      en: 'Sources give its deepest dive as roughly 2,000–2,250 m.',
    },
    sources: ['noaa-fisheries', 'whoi', 'nhm'],
  },
  {
    id: 'triplewart-seadevil',
    category: 'fish',
    name: { zh: '三疣角鮟鱇', en: 'Triplewart Seadevil' },
    scientific: 'Cryptopsaras couesii',
    depth: {
      typical: [500, 1250],
      observed: [75, 4000],
    },
    displayDepth: 1180,
    size: {
      lengthM: 0.3,
      maxM: 0.44,
      note: { zh: '雌性；雄性很小，会附着在雌性身上', en: 'females; tiny males attach to the female' },
    },
    diet: { zh: '小鱼和甲壳类', en: 'Small fish and crustaceans' },
    distribution: { zh: '世界各地热带和温带大洋', en: 'Tropical and temperate oceans worldwide' },
    adaptations: [
      { zh: '头上的短钓竿末端有发光诱饵', en: 'A short rod on its head carries a glowing lure' },
      { zh: '背上有三个小小的肉疣，可能也会发光', en: 'Three small bumps on its back may also glow' },
    ],
    kidLine: {
      zh: '我背上有三个小灯泡！',
      en: 'I have three little light bulbs on my back!',
    },
    facts: [
      {
        zh: '小小的雄鱼会一直附着在大大的雌鱼身上生活。',
        en: 'The tiny male stays attached to the much bigger female for life.',
      },
    ],
    art: {
      plan: 'angler',
      variant: 'triplewart',
      glow: true,
      palette: { body: '#1e1a1a', belly: '#2a2424', fin: '#161313', glow: '#8ff0ff' },
    },
    behavior: 'angler-lure',
    sources: ['fishbase', 'mbari'],
  },
  {
    id: 'big-red-jelly',
    category: 'jelly',
    name: { zh: '大红水母', en: 'Big Red Jelly' },
    scientific: 'Tiburonia granrojo',
    depth: {
      typical: [600, 1500],
    },
    displayDepth: 1260,
    size: { lengthM: [0.6, 0.75], note: { zh: '伞的直径', en: 'bell diameter' } },
    diet: { zh: '了解很少', en: 'Poorly known' },
    distribution: { zh: '太平洋的深水区，从日本到加利福尼亚湾', en: 'Deep Pacific, from Japan to the Gulf of California' },
    adaptations: [
      { zh: '深红色的身体在没有红光的深海里几乎看不见', en: 'Its deep red body is nearly invisible where no red light reaches' },
      { zh: '没有长触手，而是用4到7条粗壮的“口腕”取食', en: 'Instead of long tentacles, it has 4 to 7 thick feeding arms' },
    ],
    kidLine: {
      zh: '我是红红的，在黑暗的深海里就像隐身了一样！',
      en: 'I am bright red, which makes me invisible in the dark sea!',
    },
    facts: [
      {
        zh: '大红水母直到2003年才被MBARI的科学家正式命名为新物种。',
        en: 'MBARI scientists only described it as a new species in 2003.',
      },
      {
        zh: '它的名字来自MBARI的深海机器人“Tiburon”和西班牙语的“大红”（gran rojo）。',
        en: 'Its name honours MBARI\'s robot "Tiburon" and the Spanish for "big red".',
      },
    ],
    art: {
      plan: 'jelly',
      variant: 'big-red',
      palette: { body: '#b0202e', accent: '#7a1420', fin: '#c23a46' },
    },
    behavior: 'jelly-pulse',
    uncertain: {
      zh: '这种水母只被观察到几十次，食性尚不清楚。',
      en: 'Only seen a few dozen times; its diet is still unknown.',
    },
    sources: ['mbari'],
  },
  {
    id: 'cuviers-beaked-whale',
    category: 'mammal',
    name: { zh: '柯氏喙鲸', en: 'Cuvier\'s Beaked Whale' },
    scientific: 'Ziphius cavirostris',
    depth: {
      typical: [1000, 1500],
      record: {
        m: 2992,
        note: {
          zh: '2014年研究（Schorr等）记录到下潜2992米，是哺乳动物最深纪录',
          en: 'A 2,992 m dive recorded in a 2014 study (Schorr et al.): the deepest known for any mammal',
        },
      },
    },
    displayDepth: 1340,
    size: { lengthM: [5, 7] },
    diet: { zh: '深海乌贼和鱼类', en: 'Deep-sea squid and fish' },
    distribution: { zh: '世界各大洋的深水区', en: 'Deep waters of oceans worldwide' },
    adaptations: [
      { zh: '用回声定位在漆黑的深海捕食', en: 'Echolocates to hunt in the pitch-dark deep' },
      { zh: '在下潜时肺会被压扁，减少氮气进入血液', en: 'Its lungs collapse on deep dives, limiting nitrogen in the blood' },
    ],
    kidLine: {
      zh: '我是潜水冠军，能潜得比谁都深！',
      en: 'I am the diving champion. I can dive deeper than anyone!',
    },
    facts: [
      {
        zh: '同一项研究还记录到一次长达137分钟的潜水。',
        en: 'The same study recorded a dive lasting 137 minutes.',
      },
      {
        zh: '它的脸圆圆的，看起来常常像在微笑。',
        en: 'Its rounded face often looks like it is smiling.',
      },
    ],
    art: {
      plan: 'cetacean',
      variant: 'beaked',
      palette: { body: '#7a6f66', belly: '#9a8f86', accent: '#d8d0c8', fin: '#665c54' },
    },
    sound: 'dolphin-click',
    foods: ['squid', 'seagrass', 'algae'],
    sources: ['noaa-fisheries', 'nhm'],
  },
  {
    id: 'humpback-anglerfish',
    category: 'fish',
    name: { zh: '鮟鱇鱼', en: 'Humpback Anglerfish' },
    scientific: 'Melanocetus johnsonii',
    depth: {
      typical: [100, 1500],
      observed: [100, 3600],
    },
    displayDepth: 1420,
    size: {
      lengthM: 0.18,
      note: { zh: '雌性；雄性只有约3厘米', en: 'females; males are only about 3 cm' },
    },
    diet: { zh: '鱼类和甲壳类', en: 'Fish and crustaceans' },
    distribution: { zh: '世界各地热带和温带大洋', en: 'Tropical and temperate oceans worldwide' },
    adaptations: [
      { zh: '头上的“钓竿”顶端有发光细菌，像一盏小灯吸引猎物', en: 'Glowing bacteria at the tip of its head "fishing rod" attract prey' },
      { zh: '大嘴巴和能伸展的胃，可以吃下很大的食物', en: 'A huge mouth and stretchy stomach let it eat large meals' },
    ],
    kidLine: {
      zh: '我自己带着一盏小灯，可以在黑暗中寻找食物！',
      en: 'I carry my own little light to find food in the dark!',
    },
    facts: [
      {
        zh: '2014年，MBARI首次拍到了活的黑鮟鱇在深海中游动的影像。',
        en: 'In 2014, MBARI filmed a living humpback anglerfish in the deep sea for the first time.',
      },
      {
        zh: '只有雌鱼才有发光的钓竿。',
        en: 'Only females have the glowing lure.',
      },
    ],
    art: {
      plan: 'angler',
      variant: 'humpback',
      glow: true,
      palette: { body: '#1c1a1d', belly: '#26232a', fin: '#151316', glow: '#9ff5ff' },
    },
    behavior: 'angler-lure',
    foods: ['fish', 'seagrass', 'algae'],
    star: true,
    sources: ['fishbase', 'mbari'],
  },
  {
    id: 'black-swallower',
    category: 'fish',
    name: { zh: '黑叉齿龙䲢', en: 'Black Swallower' },
    scientific: 'Chiasmodon niger',
    depth: {
      typical: [700, 1900],
      observed: [150, 3900],
    },
    displayDepth: 1500,
    size: { lengthM: 0.25, maxM: 0.25 },
    diet: { zh: '其他鱼类', en: 'Other fish' },
    distribution: { zh: '世界各地热带和亚热带大洋', en: 'Tropical and subtropical oceans worldwide' },
    adaptations: [
      { zh: '胃可以撑得非常大，能装下比自己还长的食物', en: 'Its stomach stretches enough to hold a meal longer than itself' },
      { zh: '下巴可以张得很大', en: 'Its jaws can open extremely wide' },
    ],
    kidLine: {
      zh: '我的肚子可以撑得像气球一样大！',
      en: 'My tummy can stretch like a balloon!',
    },
    facts: [
      {
        zh: '人们曾发现黑叉齿龙䲢的肚子里装着一条比它自己还长的鱼。',
        en: 'Black swallowers have been found with a fish longer than themselves in their stomach.',
      },
    ],
    art: {
      plan: 'fish',
      elongation: 4.5,
      tail: 'fork',
      dorsal: 'normal',
      mouth: 'big',
      eye: 'small',
      palette: { body: '#1f1d22', belly: '#2b2830', fin: '#18161a' },
    },
    sources: ['fishbase', 'si-ocean'],
  },
  {
    id: 'bristlemouth',
    category: 'fish',
    name: { zh: '圆罩鱼（钻光鱼）', en: 'Bristlemouth' },
    scientific: 'Cyclothone (several species)',
    depth: {
      typical: [300, 2500],
    },
    displayDepth: 1580,
    size: { lengthM: [0.03, 0.08] },
    diet: { zh: '桡足类等小型浮游动物', en: 'Copepods and other tiny zooplankton' },
    distribution: { zh: '世界各大洋', en: 'All the world\'s oceans' },
    adaptations: [
      { zh: '细细的牙齿像刷子的毛', en: 'Tiny, bristle-like teeth' },
      { zh: '一些种类身上有小小的发光器', en: 'Some species have small light organs' },
    ],
    kidLine: {
      zh: '我个子很小，可我的伙伴数量是全世界最多的！',
      en: 'I am tiny, but there are more of us than any other animal with a backbone!',
    },
    facts: [
      {
        zh: '科学家认为圆罩鱼可能是地球上数量最多的脊椎动物，可能有数百万亿条甚至更多。',
        en: 'Scientists think bristlemouths may be the most numerous vertebrates on Earth, possibly hundreds of trillions or more.',
      },
    ],
    art: {
      plan: 'fish',
      elongation: 5,
      tail: 'fork',
      dorsal: 'normal',
      mouth: 'big',
      eye: 'small',
      photophores: true,
      glow: true,
      palette: { body: '#252229', belly: '#1c1a1f', fin: '#2e2b33', glow: '#7fe3ff' },
    },
    behavior: 'glow-flash',
    uncertain: {
      zh: '它们的确切数量很难统计，各种估算差别很大。',
      en: 'Their exact numbers are hard to count, and estimates vary widely.',
    },
    sources: ['si-ocean', 'noaa-oe', 'fishbase'],
  },
  {
    id: 'colossal-squid',
    category: 'cephalopod',
    name: { zh: '巨枪乌贼', en: 'Colossal Squid' },
    scientific: 'Mesonychoteuthis hamiltoni',
    depth: {
      typical: [1000, 2200],
      observed: [0, 2200],
    },
    displayDepth: 1660,
    size: {
      lengthM: [4, 6],
      note: {
        zh: '估计值；已知最重的标本约495公斤',
        en: 'estimated; the heaviest specimen known weighed about 495 kg',
      },
    },
    diet: { zh: '深海鱼类，如南极犬牙鱼', en: 'Deep-sea fish such as toothfish' },
    distribution: { zh: '南大洋，环绕南极洲', en: 'Southern Ocean around Antarctica' },
    adaptations: [
      { zh: '眼睛直径约27厘米，是动物界最大的眼睛之一', en: 'Eyes about 27 cm across, among the largest in the animal kingdom' },
      { zh: '触腕上的吸盘有可以转动的钩子', en: 'Suckers on its tentacles have rotating hooks' },
    ],
    kidLine: {
      zh: '我是世界上最重的无脊椎动物！',
      en: 'I am the heaviest animal without a backbone in the world!',
    },
    facts: [
      {
        zh: '新西兰蒂帕帕博物馆收藏着一只约495公斤重的巨枪乌贼标本。',
        en: 'Te Papa museum in New Zealand holds a colossal squid specimen weighing about 495 kg.',
      },
      {
        zh: '2025年，科学家第一次在深海里拍到活的巨枪乌贼幼体。',
        en: 'In 2025, scientists filmed a living young colossal squid in the deep sea for the first time.',
      },
    ],
    art: {
      plan: 'squid',
      variant: 'colossal',
      palette: { body: '#a8322e', accent: '#d36a5a', fin: '#8f2926' },
    },
    behavior: 'squid-ink',
    uncertain: {
      zh: '成年巨枪乌贼几乎从未被活着观察到，它的长度和深度范围都只是估计。',
      en: 'Adults have almost never been seen alive; its length and depth range are estimates.',
    },
    sources: ['te-papa', 'schmidt', 'nhm'],
  },
  {
    id: 'fangtooth',
    category: 'fish',
    name: { zh: '角高体金眼鲷（尖牙鱼）', en: 'Fangtooth' },
    scientific: 'Anoplogaster cornuta',
    depth: {
      typical: [500, 2000],
      observed: [0, 5000],
    },
    displayDepth: 1740,
    size: { lengthM: 0.15, maxM: 0.16 },
    diet: { zh: '小鱼和甲壳类', en: 'Small fish and crustaceans' },
    distribution: { zh: '世界各地热带和温带大洋', en: 'Tropical and temperate oceans worldwide' },
    adaptations: [
      { zh: '下颌最长的两颗牙齿太长了，闭嘴时会收进头两侧的小凹槽里', en: 'Its two longest lower teeth fit into sockets beside its brain when it closes its mouth' },
      { zh: '靠身体两侧的感觉系统察觉附近游动的猎物', en: 'Senses nearby prey moving with its lateral line' },
    ],
    kidLine: {
      zh: '我个子小小的，牙齿却大大的！',
      en: 'I am small, but my teeth are big!',
    },
    facts: [
      {
        zh: '和身体比起来，尖牙鱼的牙齿是所有海洋鱼类中最大的之一。',
        en: 'For its body size, the fangtooth has some of the largest teeth of any ocean fish.',
      },
      {
        zh: '幼鱼和成鱼长得很不一样，科学家曾以为它们是两种鱼。',
        en: 'Young and adult fangtooths look so different that scientists once thought they were two species.',
      },
    ],
    art: {
      plan: 'fish',
      elongation: 2.4,
      tail: 'fork',
      dorsal: 'normal',
      mouth: 'fangs',
      eye: 'small',
      palette: { body: '#2a2224', belly: '#33292b', fin: '#221b1d' },
    },
    sources: ['fishbase', 'si-ocean', 'mba'],
  },
  {
    id: 'black-dragonfish',
    category: 'fish',
    name: { zh: '黑巨口鱼', en: 'Black Dragonfish' },
    scientific: 'Idiacanthus atlanticus',
    depth: {
      typical: [500, 2000],
    },
    displayDepth: 1820,
    size: {
      lengthM: 0.4,
      note: { zh: '雌性；雄性只有约5厘米', en: 'females; males are only about 5 cm' },
    },
    diet: { zh: '小鱼和甲壳类', en: 'Small fish and crustaceans' },
    distribution: { zh: '南半球温带大洋', en: 'Temperate Southern Hemisphere oceans' },
    adaptations: [
      { zh: '下巴上有一根长长的发光须', en: 'A long glowing barbel hangs from its chin' },
      { zh: '黑色的皮肤几乎能吸收所有光线，在黑暗中很难被看见', en: 'Its ultra-black skin absorbs almost all light, making it hard to see' },
    ],
    kidLine: {
      zh: '我下巴上挂着一盏小灯笼！',
      en: 'I have a little lantern hanging from my chin!',
    },
    facts: [
      {
        zh: '它的幼鱼眼睛长在长长的柄上，就像两根天线。',
        en: 'Its young have eyes on long stalks, like two antennae.',
      },
      {
        zh: '雌鱼晚上会游到较浅的地方，雄鱼一直留在深处。',
        en: 'Females swim up at night, while males stay deep.',
      },
    ],
    art: {
      plan: 'eel',
      variant: 'dragonfish',
      glow: true,
      palette: { body: '#0e0d10', accent: '#2a1f2e', fin: '#141216', glow: '#ff5ac8' },
    },
    behavior: 'glow-flash',
    sources: ['fishbase', 'australian-museum'],
  },
  {
    id: 'atolla-jelly',
    category: 'jelly',
    name: { zh: '阿托拉水母（冠水母）', en: 'Atolla Jelly' },
    scientific: 'Atolla wyvillei',
    depth: {
      typical: [500, 2500],
      observed: [500, 5000],
    },
    displayDepth: 1900,
    size: { lengthM: [0.1, 0.17], note: { zh: '伞的直径', en: 'bell diameter' } },
    diet: { zh: '小型甲壳类等浮游动物', en: 'Small crustaceans and other zooplankton' },
    distribution: { zh: '世界各大洋的深水区', en: 'Deep waters of oceans worldwide' },
    adaptations: [
      { zh: '深红色的伞在深海中不易被发现', en: 'Its deep red bell is hard to see in the deep' },
      { zh: '受到攻击时会发出旋转的蓝色光环', en: 'When attacked, it flashes spinning rings of blue light' },
    ],
    kidLine: {
      zh: '有人欺负我时，我会闪出蓝光大声“喊救命”！',
      en: 'If someone bothers me, I flash blue lights to call for help!',
    },
    facts: [
      {
        zh: '它的蓝光被称为“防盗警报”，可能会引来更大的动物，把攻击它的家伙吓跑。',
        en: 'Its light show is called a "burglar alarm": it may attract bigger animals that scare the attacker away.',
      },
    ],
    art: {
      plan: 'jelly',
      variant: 'atolla',
      glow: true,
      palette: { body: '#9a1e2c', accent: '#5a0f18', fin: '#b0303e', glow: '#4fa8ff' },
    },
    behavior: 'glow-flash',
    sources: ['mbari', 'noaa-oe'],
  },
  {
    id: 'deep-sea-red-shrimp',
    category: 'crustacean',
    name: { zh: '深海红虾', en: 'Deep-sea Red Shrimp' },
    scientific: 'Acanthephyra (several species)',
    depth: {
      typical: [500, 2500],
    },
    displayDepth: 1980,
    size: { lengthM: [0.05, 0.12] },
    diet: { zh: '小型甲壳类和海洋雪', en: 'Small crustaceans and marine snow' },
    distribution: { zh: '世界各大洋的深水区', en: 'Deep waters of oceans worldwide' },
    adaptations: [
      { zh: '受到威胁时会喷出一团发光的液体，迷惑敌人', en: 'Spews a cloud of glowing liquid to confuse predators' },
      { zh: '红色的身体在深海中几乎看不见', en: 'Its red body is almost invisible in the deep' },
    ],
    kidLine: {
      zh: '我会喷出一团亮晶晶的光雾，然后溜走！',
      en: 'I puff out a sparkly cloud of light and zoom away!',
    },
    facts: [
      {
        zh: '深海里没有红光，所以红色的动物看起来就像黑色一样，很好地隐藏起来。',
        en: 'There is no red light in the deep, so red animals look black and stay hidden.',
      },
    ],
    art: {
      plan: 'shrimp',
      variant: 'red-shrimp',
      glow: true,
      palette: { body: '#c0282e', accent: '#e8605a', fin: '#a82025', glow: '#5fd0ff' },
    },
    behavior: 'glow-flash',
    uncertain: {
      zh: '这个属有很多种类，深度范围因种类而异。',
      en: 'This genus has many species, and depth ranges differ between them.',
    },
    sources: ['noaa-oe', 'si-ocean', 'worms'],
  },
  {
    id: 'helmet-jellyfish',
    category: 'jelly',
    name: { zh: '盔水母', en: 'Helmet Jellyfish' },
    scientific: 'Periphylla periphylla',
    depth: {
      typical: [400, 2700],
    },
    displayDepth: 2100,
    size: { lengthM: [0.1, 0.2], note: { zh: '伞的高度', en: 'bell height' } },
    diet: { zh: '甲壳类、小鱼和其他浮游动物', en: 'Crustaceans, small fish and other zooplankton' },
    distribution: { zh: '世界各大洋的深水区，也生活在挪威的一些峡湾', en: 'Deep oceans worldwide, and some Norwegian fjords' },
    adaptations: [
      { zh: '红色的胃能遮住被吃下的发光猎物的光', en: 'A red stomach hides the glow of bioluminescent prey it has eaten' },
      { zh: '怕光，白天躲在深处', en: 'Avoids light and stays deep during the day' },
    ],
    kidLine: {
      zh: '我戴着一顶尖尖的红帽子！',
      en: 'I wear a pointy red hat!',
    },
    facts: [
      {
        zh: '盔水母受到打扰时能发出蓝色的闪光。',
        en: 'Helmet jellies can flash blue light when disturbed.',
      },
    ],
    art: {
      plan: 'jelly',
      variant: 'helmet',
      glow: true,
      translucent: true,
      palette: { body: '#c9a0a8', accent: '#8a1a2a', fin: '#b05060', glow: '#4fa8ff' },
    },
    behavior: 'jelly-pulse',
    uncertain: {
      zh: '它会上下迁移，资料中的深度范围差别较大。',
      en: 'It migrates up and down, so published depth ranges vary.',
    },
    sources: ['mbari', 'noaa-oe', 'worms'],
  },
  {
    id: 'cookiecutter-shark',
    category: 'shark-ray',
    name: { zh: '巴西达摩鲨', en: 'Cookiecutter Shark' },
    scientific: 'Isistius brasiliensis',
    depth: {
      typical: [1000, 3500],
      observed: [0, 3700],
    },
    displayDepth: 2250,
    size: { lengthM: 0.45, maxM: 0.56 },
    diet: { zh: '从大型动物身上咬下圆形小块，也吃乌贼', en: 'Takes small round bites from large animals; also eats squid' },
    distribution: { zh: '世界各地热带和亚热带大洋', en: 'Tropical and subtropical oceans worldwide' },
    adaptations: [
      { zh: '腹部会发出绿光，帮助隐藏身影', en: 'Its belly glows green to hide its shape' },
      { zh: '嘴唇像吸盘一样能吸住大动物的皮肤', en: 'Suction-cup lips help it latch on to big animals' },
    ],
    kidLine: {
      zh: '我只有小小的个子，却会咬出饼干形状的小洞！',
      en: 'I am small, but I take cookie-shaped bites!',
    },
    facts: [
      {
        zh: '它会在鲸、海豚和大鱼身上留下圆圆的小伤口，就像用饼干模具切出来的。',
        en: 'It leaves round marks on whales, dolphins and big fish, like a cookie cutter.',
      },
      {
        zh: '它白天待在很深的地方，晚上游到浅水区。',
        en: 'It stays very deep by day and rises toward the surface at night.',
      },
    ],
    art: {
      plan: 'shark',
      variant: 'cookiecutter',
      glow: true,
      palette: { body: '#5a4a3c', belly: '#3a3028', accent: '#2a221c', fin: '#4a3c30', glow: '#7aff9a' },
    },
    behavior: 'glow-flash',
    uncertain: {
      zh: '这里的“常见深度”指白天的估计深度；夜里它会游到靠近海面的地方。确切深度仍不确定。',
      en: 'The typical range here is its estimated daytime depth; at night it rises near the surface. Exact depths are uncertain.',
    },
    sources: ['fishbase', 'noaa-fisheries'],
  },
  {
    id: 'gulper-eel',
    category: 'fish',
    name: { zh: '宽咽鱼', en: 'Gulper Eel' },
    scientific: 'Eurypharynx pelecanoides',
    depth: {
      typical: [500, 3000],
      observed: [500, 7600],
    },
    displayDepth: 2400,
    size: { lengthM: 0.75, maxM: 1 },
    diet: { zh: '小型甲壳类，也吃小鱼', en: 'Small crustaceans, also small fish' },
    distribution: { zh: '世界各地热带和温带大洋', en: 'Tropical and temperate oceans worldwide' },
    adaptations: [
      { zh: '巨大的嘴巴像网兜一样张开，把食物连水一起兜进去', en: 'Its huge mouth opens like a net, scooping up prey with water' },
      { zh: '长长的尾巴末端有一个会发光的小器官', en: 'The tip of its long tail has a small glowing organ' },
    ],
    kidLine: {
      zh: '我的嘴巴大大的，像一个大网兜！',
      en: 'My mouth is huge, like a big scoop net!',
    },
    facts: [
      {
        zh: '它的嘴巴和身体比起来特别大，所以也叫“鹈鹕鳗”。',
        en: 'Its mouth is so big for its body that it is also called the pelican eel.',
      },
    ],
    art: {
      plan: 'eel',
      variant: 'gulper',
      glow: true,
      palette: { body: '#151318', accent: '#2a2630', fin: '#1c1a20', glow: '#ff6ab0' },
    },
    foods: ['shrimp', 'seals', 'seagrass'],
    sources: ['fishbase', 'si-ocean', 'noaa-oe'],
  },
  {
    id: 'bigfin-squid',
    category: 'cephalopod',
    name: { zh: '大鳍鱿', en: 'Bigfin Squid' },
    scientific: 'Magnapinna (several species)',
    depth: {
      typical: [1600, 4800],
      record: {
        m: 6212,
        note: {
          zh: '在菲律宾海沟约6212米处被记录到，是第一只在超深渊带拍到的乌贼',
          en: 'Recorded at about 6,212 m in the Philippine Trench: the first squid seen in the hadal zone',
        },
      },
    },
    displayDepth: 2550,
    size: {
      lengthM: [4, 8],
      note: { zh: '包括细长腕的总长（根据影像估计）', en: 'total length including long thin arms (estimated from video)' },
    },
    diet: { zh: '了解很少', en: 'Poorly known' },
    distribution: { zh: '世界各大洋的深海，常在海底附近', en: 'Deep oceans worldwide, often near the seafloor' },
    adaptations: [
      { zh: '腕和触腕又细又长，弯成像手肘一样的形状', en: 'Its arms are extremely long and thin, bent like elbows' },
      { zh: '有一对很大的鳍，用来慢慢游动', en: 'Large fins help it swim slowly' },
    ],
    kidLine: {
      zh: '我的手臂又细又长，像长长的面条！',
      en: 'My arms are long and thin like noodles!',
    },
    facts: [
      {
        zh: '大鳍鱿主要是通过深海潜水器和机器人拍摄的影像才被人们认识的。',
        en: 'Bigfin squids are known mostly from videos taken by submarines and deep-sea robots.',
      },
    ],
    art: {
      plan: 'squid',
      variant: 'bigfin',
      translucent: true,
      palette: { body: '#e8d8d0', accent: '#c8a090', fin: '#f0e2da' },
    },
    uncertain: {
      zh: '几乎没有完整的成年标本，大小和生活习性都只是估计。',
      en: 'Almost no complete adult specimens exist; size and habits are estimates.',
    },
    sources: ['mbari', 'noaa-oe'],
  },
  {
    id: 'abyssal-grenadier',
    category: 'fish',
    name: { zh: '深海突吻鳕（鼠尾鳕）', en: 'Abyssal Grenadier' },
    scientific: 'Coryphaenoides armatus',
    depth: {
      typical: [2000, 4700],
      observed: [280, 5200],
    },
    displayDepth: 2850,
    size: { lengthM: 0.8, maxM: 1 },
    diet: { zh: '鱼类、乌贼、甲壳类和动物残骸', en: 'Fish, squid, crustaceans and dead animals' },
    distribution: { zh: '世界各大洋的深海海底附近', en: 'Near the deep seafloor in oceans worldwide' },
    adaptations: [
      { zh: '尾巴细长像老鼠尾巴，游泳时省力', en: 'A long, rat-like tapering tail for slow, efficient swimming' },
      { zh: '下巴上的小触须帮助它在海底找食物', en: 'A small chin barbel helps it find food on the seafloor' },
    ],
    kidLine: {
      zh: '我有一条像小老鼠一样的长尾巴！',
      en: 'I have a long tail just like a little mouse!',
    },
    facts: [
      {
        zh: '深海摄像机放下诱饵后，鼠尾鳕常常是最早赶来的鱼之一。',
        en: 'When deep-sea cameras drop bait, grenadiers are often among the first fish to arrive.',
      },
    ],
    art: {
      plan: 'fish',
      variant: 'grenadier',
      elongation: 5.5,
      tail: 'tapered',
      dorsal: 'tall',
      mouth: 'down',
      eye: 'big',
      barbel: true,
      palette: { body: '#6b6660', belly: '#7d7872', fin: '#5a5550' },
    },
    sources: ['fishbase', 'noaa-oe'],
  },
  {
    id: 'harp-sponge',
    category: 'other',
    name: { zh: '竖琴海绵', en: 'Harp Sponge' },
    scientific: 'Chondrocladia lyra',
    depth: {
      typical: [3300, 3500],
    },
    displayDepth: 3350,
    size: { lengthM: 0.35, note: { zh: '高度（约值）', en: 'height (approximate)' } },
    diet: { zh: '被钩住的小型甲壳类', en: 'Tiny crustaceans caught on its hooks' },
    distribution: { zh: '目前已知于美国加利福尼亚外海的深海', en: 'Known from the deep sea off California' },
    adaptations: [
      { zh: '直立的枝条上布满小钩子，能粘住漂过的小动物', en: 'Upright branches covered with tiny hooks snag drifting animals' },
      { zh: '是一种“吃肉”的海绵，和大多数靠过滤海水进食的海绵不同', en: 'A meat-eating sponge, unlike most sponges that filter water' },
    ],
    kidLine: {
      zh: '我长得像一把竖琴，静静站在深海海底！',
      en: 'I look like a harp standing quietly on the deep seafloor!',
    },
    facts: [
      {
        zh: '竖琴海绵是MBARI的科学家用深海机器人发现的，2012年被正式命名。',
        en: 'MBARI scientists found it with deep-sea robots and named it in 2012.',
      },
    ],
    art: {
      plan: 'other',
      variant: 'sponge',
      palette: { body: '#ece6d8', accent: '#d4c8b0', fin: '#f4efe4' },
    },
    uncertain: {
      zh: '目前只在很少的地点被观察到，分布范围可能更广。',
      en: 'Only seen at a few sites so far; its range may be wider.',
    },
    sources: ['mbari'],
  },
  {
    id: 'dumbo-octopus',
    category: 'cephalopod',
    name: { zh: '小飞象章鱼', en: 'Dumbo Octopus' },
    scientific: 'Grimpoteuthis (several species)',
    depth: {
      typical: [1000, 4000],
      observed: [1000, 7000],
    },
    displayDepth: 3700,
    size: { lengthM: [0.2, 0.3] },
    diet: { zh: '海底附近的小型甲壳类和蠕虫', en: 'Small crustaceans and worms near the seafloor' },
    distribution: { zh: '世界各大洋的深海', en: 'Deep oceans worldwide' },
    adaptations: [
      { zh: '头上一对像耳朵的鳍，扇动着慢慢游泳', en: 'Flaps a pair of ear-like fins to swim slowly' },
      { zh: '腕之间有薄膜相连，像一把伞', en: 'Webbing between its arms works like an umbrella' },
    ],
    kidLine: {
      zh: '我扇着像大耳朵一样的鳍，在深海里飞！',
      en: 'I flap my big ear-like fins to fly through the deep!',
    },
    facts: [
      {
        zh: '它的名字来自迪士尼电影里会飞的小象“小飞象”。',
        en: 'It is named after Dumbo, the flying elephant from the Disney film.',
      },
      {
        zh: '小飞象章鱼会把猎物整个吞下去，而不是像其他章鱼那样撕开。',
        en: 'It swallows prey whole instead of tearing it like other octopuses.',
      },
    ],
    art: {
      plan: 'octopus',
      variant: 'dumbo',
      translucent: true,
      palette: { body: '#e8a8a0', accent: '#d08078', fin: '#f0bcb4' },
    },
    behavior: 'spin',
    foods: ['worms', 'seals', 'seagrass'],
    star: true,
    uncertain: {
      zh: '这一属有多个种类，深度范围因种而异。',
      en: 'There are several species, and depth ranges differ between them.',
    },
    sources: ['noaa-oe', 'mbari', 'si-ocean'],
  },
];
