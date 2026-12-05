import type { Creature } from '../schema';

/**
 * Abyssal zone (4,000–5,999 m) creatures.
 * Every displayDepth lies inside depth.typical; values are spread ~110–150 m apart.
 */
export const ABYSSAL: Creature[] = [
  {
    id: 'tripod-fish',
    category: 'fish',
    name: { zh: '三脚架鱼', en: 'Tripod Fish' },
    scientific: 'Bathypterois grallator',
    depth: { typical: [880, 4720] },
    displayDepth: 4020,
    size: { lengthM: 0.3, maxM: 0.43 },
    diet: { zh: '随水漂来的小型甲壳类（如桡足类）', en: 'Tiny drifting crustaceans such as copepods' },
    distribution: {
      zh: '大西洋、印度洋和西太平洋的热带至暖温带深海海底',
      en: 'Tropical to warm-temperate deep seafloor of the Atlantic, Indian and western Pacific oceans',
    },
    adaptations: [
      {
        zh: '腹鳍和尾鳍下部各有一根很长的鳍条，像三脚架一样把身体撑离泥地',
        en: 'Very long rays on its pelvic and lower tail fins prop it up off the mud like a tripod',
      },
      {
        zh: '面朝水流静静等待，用像触角一样的胸鳍感知漂来的食物',
        en: 'It faces into the current and uses feeler-like pectoral fins to sense drifting food',
      },
    ],
    kidLine: { zh: '我用三根长长的"高跷"站在海底！', en: 'I stand on the seafloor on three long stilts!' },
    facts: [
      {
        zh: '它的"高跷"鳍条可以比整个身体还长。',
        en: 'Its stilt-like fin rays can be longer than its whole body.',
      },
      {
        zh: '鳍条游泳时是软的，站在海底时会变得硬挺。',
        en: 'The fin rays are floppy while it swims but turn stiff when it perches on the bottom.',
      },
    ],
    art: {
      plan: 'fish',
      variant: 'tripod',
      elongation: 5,
      tail: 'fork',
      dorsal: 'normal',
      eye: 'small',
      mouth: 'normal',
      palette: { body: '#3d3732', belly: '#4a433d', fin: '#2b2724' },
    },
    foods: ['plankton', 'seals', 'seagrass'],
    sources: ['fishbase', 'mbari', 'noaa-oe'],
    uncertain: {
      zh: '它最常见于约1,500–2,300米的深度，深渊带只是其分布范围的较深部分。',
      en: 'It is most common around 1,500–2,300 m; the abyssal zone is the deep end of its range.',
    },
    star: true,
  },
  {
    id: 'highfin-lizardfish',
    category: 'fish',
    name: { zh: '高鳍深海狗母鱼', en: 'Highfin Lizardfish' },
    scientific: 'Bathysaurus mollis',
    depth: { typical: [2000, 4900], observed: [1550, 4903] },
    displayDepth: 4150,
    size: { lengthM: 0.4, maxM: 0.78 },
    diet: { zh: '主要是其他鱼类', en: 'Mostly other fish' },
    distribution: {
      zh: '北纬约50°至南纬约20°之间的世界各大洋深海（东太平洋热带海域除外）',
      en: 'Deep oceans worldwide between about 50°N and 20°S (not the tropical eastern Pacific)',
    },
    adaptations: [
      { zh: '一动不动地趴在海底，等小鱼游到嘴边', en: 'Lies perfectly still on the seafloor until a fish swims close' },
      { zh: '大嘴里长满向内弯的尖牙，抓住的食物不会滑走', en: 'A big mouth full of inward-curving teeth keeps a catch from slipping away' },
    ],
    kidLine: { zh: '我静静地趴在海底，耐心等待我的点心！', en: 'I lie very still on the seafloor and wait patiently for a snack!' },
    facts: [
      {
        zh: '它通常生活在2,000米以下、水温低于4°C的冰冷海底。',
        en: 'It usually lives below 2,000 m, where the water is colder than 4°C.',
      },
      {
        zh: '它是雌雄同体的鱼：每一条都既是"爸爸"也是"妈妈"。',
        en: 'It is a hermaphrodite: each fish is both male and female.',
      },
    ],
    art: {
      plan: 'fish',
      elongation: 6,
      tail: 'fork',
      dorsal: 'tall',
      mouth: 'fangs',
      eye: 'normal',
      palette: { body: '#9b9088', belly: '#b3aaa2', fin: '#7f756e' },
    },
    sources: ['fishbase'],
    links: [
      {
        title: 'FishBase – Bathysaurus mollis',
        url: 'https://www.fishbase.se/summary/SpeciesSummary.php?genusname=Bathysaurus&speciesname=mollis',
      },
    ],
  },
  {
    id: 'ghost-octopus',
    category: 'cephalopod',
    name: { zh: '幽灵章鱼（"卡斯珀"）', en: 'Ghost Octopus ("Casper")' },
    scientific: 'Incirrata (undescribed species)',
    depth: { typical: [4290, 4290] },
    displayDepth: 4290,
    size: {
      lengthM: 0.1,
      note: { zh: '根据视频粗略估计', en: 'rough estimate from video' },
    },
    diet: { zh: '未知', en: 'Unknown' },
    distribution: { zh: '夏威夷群岛内克岛东北方的深海海底', en: 'Deep seafloor northeast of Necker Island, Hawaiian Archipelago' },
    adaptations: [
      {
        zh: '身体几乎没有色素细胞，所以看起来白白的、像小幽灵',
        en: 'It has almost no pigment cells, so it looks pale and ghostly',
      },
    ],
    kidLine: { zh: '我是一只白白的小章鱼，看起来像个友好的小幽灵！', en: "I'm a pale little octopus who looks like a friendly ghost!" },
    facts: [
      {
        zh: '2016年，NOAA的"奥克诺斯探索者号"用遥控潜水器在4,290米深处发现了它。',
        en: "In 2016 NOAA's Okeanos Explorer spotted it with a robot sub at 4,290 m deep.",
      },
      {
        zh: '这是当时人们见过的最深的无须章鱼（没有鳍的章鱼）。',
        en: 'It was the deepest finless (incirrate) octopus ever seen at the time.',
      },
      { zh: '它至今还没有正式的科学名字。', en: 'It still has no official scientific name.' },
    ],
    art: {
      plan: 'octopus',
      variant: 'common',
      palette: { body: '#f3efe9', accent: '#e4ddd4', fin: '#ece6de' },
    },
    sources: ['noaa-oe'],
    uncertain: {
      zh: '只被拍到过、从未被采集，深度范围和大小都只来自一次观察。',
      en: 'Only filmed, never collected: its depth range and size come from a single sighting.',
    },
  },
  {
    id: 'sea-pig',
    category: 'other',
    name: { zh: '海猪', en: 'Sea Pig' },
    scientific: 'Scotoplanes (several species)',
    depth: { typical: [1000, 6000], observed: [545, 6770] },
    displayDepth: 4420,
    size: { lengthM: [0.08, 0.14], maxM: 0.17 },
    diet: { zh: '泥里的有机碎屑（腐烂的海洋雪）', en: 'Bits of food in the mud (decayed marine snow)' },
    distribution: { zh: '世界各大洋的深海软泥海底', en: 'Soft muddy deep seafloors in oceans worldwide' },
    adaptations: [
      { zh: '用加长的管足当"腿"走路，不会陷进软泥里', en: 'Walks on long tube feet that keep it from sinking into soft mud' },
      { zh: '嘴边的十根触手把泥里的食物铲进嘴里', en: 'Ten tentacles around its mouth shovel food out of the mud' },
    ],
    kidLine: { zh: '我是一只粉粉的海参，用小短腿在泥里散步！', en: "I'm a pink sea cucumber who walks through the mud on little legs!" },
    facts: [
      { zh: '海猪其实是一种海参，和海星是亲戚。', en: 'A sea pig is really a kind of sea cucumber, a cousin of sea stars.' },
      {
        zh: '它们常常成群出现，而且往往面朝水流，好"闻"到漂来的食物。',
        en: 'They often gather in groups, facing into the current to sniff out food.',
      },
    ],
    art: {
      plan: 'other',
      variant: 'sea-pig',
      translucent: true,
      palette: { body: '#eab3b8', belly: '#f2cbcf', accent: '#d98f98' },
    },
    foods: ['marine-snow', 'seals', 'coral'],
    sources: ['mbari', 'nhm'],
    uncertain: {
      zh: '常见种 Scotoplanes globosa 可能是多个物种的复合体，在某些海区它多见于2,000米以浅。',
      en: 'The common species S. globosa may be several species; in some areas it is seen mostly above 2,000 m.',
    },
    star: true,
  },
  {
    id: 'deep-sea-acorn-worm',
    category: 'other',
    name: { zh: '深海柱头虫', en: 'Deep-Sea Acorn Worm' },
    scientific: 'Enteropneusta (deep-sea species)',
    depth: {
      typical: [1000, 5000],
      record: {
        m: 8116,
        note: { zh: '在亚南极海沟中被记录到约8,116米。', en: 'Recorded at about 8,116 m in sub-Antarctic trenches.' },
      },
    },
    displayDepth: 4570,
    size: { lengthM: [0.1, 0.5], note: { zh: '不同物种差别很大', en: 'varies a lot between species' } },
    diet: { zh: '海底表层沉积物中的有机物', en: 'Food particles in the top layer of seafloor mud' },
    distribution: { zh: '大西洋、东北太平洋及克拉里昂-克利珀顿区等深海海底', en: 'Deep seafloors of the Atlantic, NE Pacific and Clarion-Clipperton Zone' },
    adaptations: [
      {
        zh: '从中心向外一圈圈"吃"泥，在海底留下螺旋形的痕迹',
        en: 'It grazes mud in widening circles, leaving spiral trails on the seafloor',
      },
      { zh: '吃完一片后会离开海底，漂游到新的地方', en: 'When a patch is used up, it lifts off and drifts to a new spot' },
    ],
    kidLine: { zh: '我在海底泥巴上画出好看的螺旋！', en: 'I draw pretty spirals in the seafloor mud!' },
    facts: [
      {
        zh: '第一种深海柱头虫 Glandiceps abyssicola 是在大西洋4,570米深处发现的。',
        en: 'The first deep-sea acorn worm, Glandiceps abyssicola, was found 4,570 m deep in the Atlantic.',
      },
      {
        zh: '科学家先拍到了螺旋状的痕迹，很多年后才找到留下痕迹的动物。',
        en: 'Scientists photographed the spiral trails long before they found the animals making them.',
      },
      {
        zh: '柱头虫和海星一样，是和脊椎动物关系最近的无脊椎动物之一。',
        en: 'Along with sea stars, acorn worms are among the closest invertebrate relatives of animals with backbones.',
      },
    ],
    art: { plan: 'other', variant: 'acorn-worm', palette: { body: '#e8b64c', accent: '#c98f2e' } },
    sources: ['noaa-oe', 'si-ocean'],
    links: [{ title: 'NOC – Abyssal acorn worms (JC241 blog)', url: 'https://www.noc.ac.uk/blogs/jc241-abyssal-acorn-worms' }],
    uncertain: {
      zh: '深海柱头虫种类众多、很多尚未命名，这里的深度和大小是整个类群的概括。',
      en: 'Many deep-sea acorn worms are unnamed; depth and size here summarise the whole group.',
    },
  },
  {
    id: 'scavenger-amphipod',
    category: 'crustacean',
    name: { zh: '深海食腐钩虾', en: 'Deep-Sea Scavenger Amphipod' },
    scientific: 'Eurythenes gryllus',
    depth: { typical: [550, 7800] },
    displayDepth: 4700,
    size: { lengthM: [0.04, 0.06], maxM: 0.075 },
    diet: { zh: '沉到海底的动物尸体', en: 'Carcasses that sink to the seafloor' },
    distribution: { zh: '世界各大洋的深海', en: 'Deep waters of every ocean' },
    adaptations: [
      { zh: '能闻到很远处沉下来的食物，并迅速游过去', en: 'Smells sinking food from far away and swims there fast' },
      { zh: '一次能吃下很多，然后很久不用再吃', en: 'Can eat a big meal and then go a long time without food' },
    ],
    kidLine: { zh: '哪里有好吃的掉下来，我就和朋友们第一个赶到！', en: 'When food falls down, my friends and I get there first!' },
    facts: [
      {
        zh: '海底放下诱饵后，它们常常很快就成群出现。',
        en: 'When bait is put on the seafloor, they often show up quickly in big crowds.',
      },
      {
        zh: '基因研究发现，这个"物种"其实可能是好几种长得很像的钩虾。',
        en: 'Gene studies show this "one species" may really be several look-alike species.',
      },
    ],
    art: { plan: 'shrimp', variant: 'amphipod', palette: { body: '#e98a5f', belly: '#f2b08e', accent: '#c9623a' } },
    foods: ['carrion', 'seagrass', 'coral'],
    sources: ['sealifebase', 'worms'],
    uncertain: {
      zh: '它可能是一个隐存种复合体，较早的深度和大小数据可能混合了多个物种。',
      en: 'It may be a complex of hidden species, so older depth and size data may mix several of them.',
    },
  },
  {
    id: 'cayman-vent-shrimp',
    category: 'crustacean',
    name: { zh: '开曼热泉虾', en: 'Cayman Vent Shrimp' },
    scientific: 'Rimicaris hybisae',
    depth: { typical: [2300, 4960] },
    displayDepth: 4830,
    size: { lengthM: 0.05, note: { zh: '大致体长', en: 'approximate body length' } },
    diet: { zh: '养在身上的化能细菌', en: 'Chemosynthetic bacteria it farms on its body' },
    distribution: { zh: '加勒比海开曼海槽中部扩张中心的热液喷口', en: 'Hydrothermal vents of the Mid-Cayman Spreading Centre, Caribbean' },
    adaptations: [
      {
        zh: '没有普通的眼睛，背上有一块能感受微弱光线的器官',
        en: 'Instead of normal eyes, it has a light-sensing patch on its back',
      },
      { zh: '靠体内外的细菌把热泉里的化学物质变成食物', en: 'Bacteria turn vent chemicals into food for it' },
    ],
    kidLine: { zh: '我和成千上万的朋友一起挤在暖暖的热泉边！', en: 'I crowd around warm vents with thousands of friends!' },
    facts: [
      {
        zh: '它生活在世界上最深的已知热液喷口之一——比毕热液区，深约5,000米。',
        en: 'It lives at Beebe, one of the deepest known hydrothermal vent fields, nearly 5,000 m down.',
      },
      {
        zh: '喷口周围每平方米可以挤着多达约2,000只虾。',
        en: 'Up to about 2,000 shrimp can pack into one square metre around a vent.',
      },
    ],
    art: {
      plan: 'shrimp',
      variant: 'vent-shrimp',
      palette: { body: '#f0e6da', belly: '#f7efe6', accent: '#e9b48a' },
    },
    foods: ['bacteria', 'fish', 'seals'],
    sources: ['noaa-oe', 'worms'],
    uncertain: {
      zh: '比毕热液区的深度在不同文献中为约4,600–4,960米。',
      en: 'Published depths for the Beebe vent field range from about 4,600 to 4,960 m.',
    },
  },
  {
    id: 'gummy-squirrel',
    category: 'other',
    name: { zh: '软糖松鼠海参', en: 'Gummy Squirrel' },
    scientific: 'Psychropotes longicauda',
    depth: { typical: [2000, 5000], observed: [1100, 5173] },
    displayDepth: 4960,
    size: { lengthM: 0.3, maxM: 0.4 },
    diet: { zh: '海底泥中的有机碎屑', en: 'Food bits in seafloor mud' },
    distribution: { zh: '世界各大洋的深渊平原', en: 'Abyssal plains of oceans worldwide' },
    adaptations: [
      {
        zh: '背上高高翘起的"尾巴"状突起，可能像帆一样帮它在水流中移动',
        en: 'A tall tail-like lobe on its back may act like a sail in the current',
      },
    ],
    kidLine: { zh: '我长得像一颗松鼠形状的软糖！', en: 'I look like a squirrel-shaped gummy candy!' },
    facts: [
      {
        zh: '它的英文俗名"软糖松鼠"来自它像小熊软糖、又有松鼠尾巴一样的样子。',
        en: 'Its nickname comes from looking like a gummy candy with a squirrel tail.',
      },
      {
        zh: '它的卵直径可达约4.4毫米，是棘皮动物中最大的卵之一。',
        en: 'Its eggs can be about 4.4 mm wide, among the biggest of any echinoderm.',
      },
    ],
    art: {
      plan: 'other',
      variant: 'sea-cucumber',
      translucent: true,
      palette: { body: '#e8c06a', accent: '#d39b3f', belly: '#f0d595' },
    },
    sources: ['sealifebase', 'worms'],
    uncertain: {
      zh: '它可能是一组外形相似的隐存种，分布和大小未来可能会修订。',
      en: 'It may be a group of look-alike species, so its range and size may be revised.',
    },
  },
  {
    id: 'abyssal-squat-lobster',
    category: 'crustacean',
    name: { zh: '深海拟刺铠虾', en: 'Abyssal Squat Lobster' },
    scientific: 'Munidopsis (abyssal species)',
    depth: { typical: [2000, 5200] },
    displayDepth: 5090,
    size: { lengthM: [0.03, 0.1], note: { zh: '不同物种差别较大', en: 'varies between species' } },
    diet: { zh: '海底碎屑、尸体碎片和小动物', en: 'Seafloor debris, scraps of carcasses and small animals' },
    distribution: { zh: '世界各大洋的深海和深渊海底', en: 'Deep and abyssal seafloors worldwide' },
    adaptations: [
      { zh: '长长的螯足帮它在海底翻找食物', en: 'Long claws help it pick through the seafloor for food' },
      { zh: '许多深海种颜色苍白，眼睛退化', en: 'Many deep species are pale with reduced eyes' },
    ],
    kidLine: { zh: '我有两只长长的大钳子，在海底找好吃的！', en: 'I use my two long claws to find snacks on the seafloor!' },
    facts: [
      {
        zh: '拟刺铠虾属有大约270个物种，是种类最多的铠甲虾类群。',
        en: 'There are about 270 Munidopsis species, the largest group of squat lobsters.',
      },
      {
        zh: '有些物种分布在全世界，深达约5,200米的深渊海底。',
        en: 'Some species live worldwide on abyssal seafloors down to about 5,200 m.',
      },
    ],
    art: { plan: 'crab', variant: 'squat', palette: { body: '#efe6d8', accent: '#e2cdb2', fin: '#f4ece0' } },
    sources: ['worms', 'noaa-oe'],
    uncertain: {
      zh: '这里概括的是整个属的深海物种，具体每种的深度范围差别很大。',
      en: 'This entry summarises the abyssal members of the genus; ranges differ by species.',
    },
  },
  {
    id: 'glass-rope-sponge',
    category: 'other',
    name: { zh: '拂子介玻璃海绵', en: 'Glass Rope Sponge' },
    scientific: 'Hyalonema (several species)',
    depth: { typical: [1000, 5300] },
    displayDepth: 5200,
    size: { lengthM: [0.1, 0.5], note: { zh: '含长柄的大致高度，物种间差别大', en: 'approx. height incl. stalk; varies by species' } },
    diet: { zh: '从海水中滤食微小颗粒', en: 'Tiny particles filtered from the water' },
    distribution: { zh: '世界各大洋的深海海底，包括太平洋克拉里昂-克利珀顿区的结核区', en: 'Deep seafloors worldwide, including nodule fields of the Clarion-Clipperton Zone' },
    adaptations: [
      {
        zh: '身体由玻璃（二氧化硅）骨针构成，一根长长的玻璃丝柄把它固定在泥里或结核上',
        en: 'Its body is built from glassy silica spicules, and a long glass-fibre stalk anchors it in mud or on nodules',
      },
    ],
    kidLine: { zh: '我的身体是用像玻璃一样的细丝做成的！', en: 'My body is made of tiny glass-like threads!' },
    facts: [
      {
        zh: '在克拉里昂-克利珀顿区约4,800–5,200米深处拍到过它们。',
        en: 'They have been filmed about 4,800–5,200 m deep in the Clarion-Clipperton Zone.',
      },
      {
        zh: '它的柄上常常住着其他小动物，像一棵海底小树。',
        en: 'Other small animals often live on its stalk, like a little tree on the seafloor.',
      },
    ],
    art: { plan: 'other', variant: 'sponge', translucent: true, palette: { body: '#ece6d8', accent: '#d7cdb8' } },
    sources: ['worms', 'sealifebase'],
    uncertain: {
      zh: '拂子介属有100多种，这里的深度和大小是概括。',
      en: 'There are over 100 Hyalonema species; depth and size here are a summary.',
    },
  },
  {
    id: 'abyssal-red-prawn',
    category: 'crustacean',
    name: { zh: '深渊红对虾', en: 'Abyssal Red Prawn' },
    scientific: 'Benthesicymus crenatus',
    depth: {
      typical: [3100, 5400],
      record: {
        m: 7703,
        note: {
          zh: '2008年在日本海沟7,703米处被诱饵相机拍到，是已知最深的十足目动物记录。',
          en: 'Filmed by a baited camera at 7,703 m in the Japan Trench in 2008, the deepest decapod ever recorded.',
        },
      },
    },
    displayDepth: 5320,
    size: { lengthM: 0.1, note: { zh: '大致体长', en: 'approximate body length' } },
    diet: { zh: '小动物和海底碎屑', en: 'Small animals and seafloor scraps' },
    distribution: { zh: '太平洋的深渊海域', en: 'Abyssal waters of the Pacific Ocean' },
    adaptations: [
      { zh: '红色的身体在没有红光的深海里几乎看不见', en: 'Its red body is nearly invisible in the deep sea, where there is no red light' },
    ],
    kidLine: { zh: '我是一只红红的大虾，在很深很深的海里游来游去！', en: "I'm a red prawn swimming very, very deep!" },
    facts: [
      {
        zh: '它保持着十足目动物（虾和蟹）被拍到的最深纪录。',
        en: 'It holds the record for the deepest decapod (shrimp, prawn or crab) ever filmed.',
      },
      {
        zh: '它的同属亲戚大多住在1,000–2,000米，它却能去得深得多。',
        en: 'Most of its relatives live at 1,000–2,000 m, but it goes much deeper.',
      },
    ],
    art: { plan: 'shrimp', variant: 'red-shrimp', palette: { body: '#c43b22', belly: '#d9603f', accent: '#f08a3c' } },
    sources: ['sealifebase', 'uwa-minderoo'],
    uncertain: {
      zh: '数据库中最深可达9,726米的记录尚未得到证实。',
      en: 'A database maximum of 9,726 m has not been confirmed.',
    },
  },
  {
    id: 'swimming-sea-cucumber',
    category: 'other',
    name: { zh: '游泳海参（"无头鸡怪"）', en: 'Swimming Sea Cucumber ("Headless Chicken Monster")' },
    scientific: 'Enypniastes eximia',
    depth: {
      typical: [300, 6000],
      record: {
        m: 6900,
        note: { zh: '在爪哇海沟约6,900米处有记录。', en: 'Recorded at about 6,900 m in the Java Trench.' },
      },
    },
    displayDepth: 5440,
    size: { lengthM: [0.1, 0.25] },
    diet: { zh: '海底泥中的有机碎屑', en: 'Food bits in seafloor mud' },
    distribution: { zh: '太平洋、印度洋及南大洋等深海', en: 'Deep waters of the Pacific, Indian and Southern oceans' },
    adaptations: [
      { zh: '用头部像裙边一样的"帆"划水游泳', en: 'Rows through the water with a skirt-like veil' },
      { zh: '被碰到时皮肤里数百个小颗粒会发光', en: 'Hundreds of tiny granules in its skin glow when touched' },
    ],
    kidLine: { zh: '我是一只会游泳的海参，还会发光哦！', en: "I'm a sea cucumber who can swim and glow!" },
    facts: [
      {
        zh: '它大部分时间在海底吃泥，但常常游到离海底几米高的地方。',
        en: 'It feeds on the seafloor but often swims a few metres above it.',
      },
      {
        zh: '它的身体半透明，能看到里面的肠子。',
        en: 'Its body is see-through, so you can see its gut inside.',
      },
    ],
    art: {
      plan: 'other',
      variant: 'sea-cucumber',
      translucent: true,
      glow: true,
      palette: { body: '#d9566e', belly: '#e88a9a', accent: '#b23a52', glow: '#9ad8ff' },
    },
    behavior: 'glow-flash',
    sources: ['jamstec', 'noaa-oe'],
  },
  {
    id: 'abyssal-cusk-eel',
    category: 'fish',
    name: { zh: '深渊鼬鳚', en: 'Abyssal Cusk-Eel' },
    scientific: 'Abyssobrotula galatheae',
    depth: { typical: [3110, 7965] },
    displayDepth: 5600,
    size: { lengthM: 0.15, maxM: 0.165 },
    diet: { zh: '可能以海底小型无脊椎动物为食', en: 'Probably small seafloor invertebrates' },
    distribution: { zh: '世界各大洋热带和亚热带的深海', en: 'Deep tropical and subtropical waters of all oceans' },
    adaptations: [
      { zh: '细长柔软的身体适合在深海缓慢游动', en: 'A long, soft body suited to slow swimming in the deep' },
    ],
    kidLine: { zh: '我是一条细细长长的鱼，住在非常深的地方！', en: "I'm a long, skinny fish who lives very deep down!" },
    facts: [
      {
        zh: '它曾被认为是在8,370米处捕到的"最深的鱼"，后来发现是记录错误，实际约7,965米。',
        en: 'It was once called the deepest fish ever caught (8,370 m), but a logbook error was found: the real depth was about 7,965 m.',
      },
      {
        zh: '它是鼬鳚家族的一员，长得有点像鳗鱼，但其实不是鳗鱼。',
        en: 'It is a cusk-eel: eel-shaped, but not a true eel.',
      },
    ],
    art: {
      plan: 'fish',
      elongation: 6,
      tail: 'tapered',
      dorsal: 'long',
      eye: 'small',
      palette: { body: '#d8c6b2', belly: '#e6d8c8', fin: '#cbb59e' },
    },
    sources: ['fishbase', 'worms'],
    links: [
      {
        title: 'FishBase – Abyssobrotula galatheae',
        url: 'https://www.fishbase.se/summary/SpeciesSummary.php?genusname=Abyssobrotula&speciesname=galatheae',
      },
    ],
    uncertain: {
      zh: '标本很少，深度记录曾被修正，生活习性几乎不清楚。',
      en: 'Very few specimens exist, its depth record was corrected, and its habits are almost unknown.',
    },
  },
  {
    id: 'abyssal-brittle-star',
    category: 'other',
    name: { zh: '深海蛇尾', en: 'Abyssal Brittle Star' },
    scientific: 'Ophiuroidea (deep-sea species)',
    depth: { typical: [2000, 6000] },
    displayDepth: 5750,
    size: { lengthM: [0.05, 0.2], note: { zh: '含腕的跨度', en: 'arm span' } },
    diet: { zh: '海底碎屑、海洋雪和小动物', en: 'Seafloor debris, marine snow and tiny animals' },
    distribution: { zh: '世界各大洋的深海海底', en: 'Deep seafloors of every ocean' },
    adaptations: [
      { zh: '像蛇一样扭动细长的腕来快速移动', en: 'Wriggles its thin, snake-like arms to move quickly' },
      { zh: '腕断了还能重新长出来', en: 'It can regrow a lost arm' },
    ],
    kidLine: { zh: '我有五条扭来扭去的长胳膊！', en: 'I have five long, wiggly arms!' },
    facts: [
      {
        zh: '蛇尾是海星的亲戚，在深海泥地上非常常见。',
        en: 'Brittle stars are cousins of sea stars and are very common on deep muddy seafloors.',
      },
      {
        zh: '在太平洋克拉里昂-克利珀顿区3,000–5,000多米的深处也常能见到它们。',
        en: 'They are often seen 3,000–5,000+ m deep in the Pacific Clarion-Clipperton Zone.',
      },
    ],
    art: { plan: 'other', variant: 'brittle-star', palette: { body: '#d9b9a0', accent: '#c49c80' } },
    sources: ['worms', 'nhm'],
    uncertain: {
      zh: '这是一个大类群的概括，很多深海物种的分类仍在研究中。',
      en: 'This summarises a large group; many deep-sea species are still being sorted out.',
    },
  },
  {
    id: 'xenophyophore',
    category: 'other',
    name: { zh: '异形虫（巨型单细胞生物）', en: 'Xenophyophore' },
    scientific: 'Xenophyophorea (group)',
    depth: {
      typical: [1000, 7500],
      record: {
        m: 10641,
        note: {
          zh: '2011年在马里亚纳海沟塞壬深渊约10,641米处被拍到。',
          en: 'Filmed at about 10,641 m in the Sirena Deep, Mariana Trench, in 2011.',
        },
      },
    },
    displayDepth: 5900,
    size: {
      lengthM: [0.02, 0.1],
      maxM: 0.2,
      note: { zh: '单个细胞，最大可达约20厘米', en: 'single cell, up to ~20 cm across' },
    },
    diet: { zh: '海底的有机颗粒和微生物', en: 'Organic particles and microbes on the seafloor' },
    distribution: { zh: '世界各大洋的深海海底，尤其是深渊平原', en: 'Deep seafloors worldwide, especially abyssal plains' },
    adaptations: [
      {
        zh: '用沙粒、泥和碎壳粘成脆弱的"外壳"，并伸出细丝收集食物',
        en: 'It glues sand, mud and shell bits into a fragile shell and reaches out threads to gather food',
      },
    ],
    kidLine: { zh: '我只有一个细胞，却和你的手一样大！', en: "I'm just one single cell, but I'm as big as your hand!" },
    facts: [
      {
        zh: '它们是已知最大的单个细胞之一，属于有孔虫的一个特殊类群。',
        en: 'They are among the largest single cells known and are a special group of foraminifera.',
      },
      {
        zh: '许多小动物会住在它们的"外壳"里面和周围。',
        en: 'Many small animals live in and around their shells.',
      },
    ],
    art: { plan: 'other', variant: 'xenophyophore', palette: { body: '#cbb89a', accent: '#a8946f' } },
    sources: ['si-ocean', 'nhm', 'worms'],
    uncertain: {
      zh: '它们非常脆弱，很难完整采集，许多物种还没有被描述。',
      en: 'They are so fragile that they are hard to collect intact; many species are undescribed.',
    },
  },
];
