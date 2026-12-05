import type { Creature } from '../schema';

/**
 * Hadal zone (6,000–10,900 m, ocean trenches) creatures.
 * Every displayDepth lies inside depth.typical; values are spread ~350–550 m apart.
 */
export const HADAL: Creature[] = [
  {
    id: 'supergiant-amphipod',
    category: 'crustacean',
    name: { zh: '超巨型端足类', en: 'Supergiant Amphipod' },
    scientific: 'Alicella gigantea',
    depth: { typical: [4000, 7500], observed: [3890, 8931] },
    displayDepth: 6150,
    size: { lengthM: [0.07, 0.14], maxM: 0.34 },
    diet: { zh: '沉到海底的动物尸体', en: 'Carcasses that sink to the seafloor' },
    distribution: { zh: '太平洋、大西洋和印度洋的深渊平原和海沟', en: 'Abyssal plains and trenches of the Pacific, Atlantic and Indian oceans' },
    adaptations: [
      { zh: '个头巨大，能一次吃下很多食物，熬过长时间的饥饿', en: 'Its huge size lets it eat a lot at once and survive long gaps between meals' },
      { zh: '灵敏的感觉器官帮它找到远处沉下的食物', en: 'Sensitive senses help it find food that sinks far away' },
    ],
    kidLine: { zh: '我是世界上最大的端足类，有一条面包那么长！', en: "I'm the biggest amphipod in the world, as long as a loaf of bread!" },
    facts: [
      {
        zh: '它最长可达约34厘米，而它的海边亲戚沙蚤只有约1–2厘米。',
        en: 'It can reach about 34 cm, while its beach cousins, sand hoppers, are only 1–2 cm long.',
      },
      {
        zh: '2025年的一项研究分析了195条记录，估计它可能分布在全球约59%的海洋中。',
        en: 'A 2025 study of 195 records estimated it may live across about 59% of the world ocean.',
      },
    ],
    art: { plan: 'shrimp', variant: 'amphipod', palette: { body: '#f2dcc8', belly: '#f7e9dc', accent: '#e3bfa0' } },
    foods: ['carrion', 'seagrass', 'coral'],
    sources: ['uwa-minderoo', 'worms'],
    links: [
      {
        title: 'UWA – Study finds deep-sea giant may inhabit more than half the world’s oceans',
        url: 'https://www.uwa.edu.au/news/article/2025/may/study-finds-deep-sea-giant-may-inhabit-more-than-half-the-worlds-oceans',
      },
    ],
    uncertain: {
      zh: '"通常深度"是根据3,890–8,931米的已知记录估计的，真实分布仍在研究中。',
      en: 'The typical range is estimated from records spanning 3,890–8,931 m; its true range is still being studied.',
    },
    star: true,
  },
  {
    id: 'plastic-amphipod',
    category: 'crustacean',
    name: { zh: '塑料钩虾', en: 'Plastic Amphipod' },
    scientific: 'Eurythenes plasticus',
    depth: { typical: [6010, 6949] },
    displayDepth: 6500,
    size: { lengthM: 0.05, note: { zh: '大致体长', en: 'approximate body length' } },
    diet: { zh: '沉到海底的食物残渣和尸体', en: 'Sinking food scraps and carcasses' },
    distribution: { zh: '西北太平洋马里亚纳海沟', en: 'Mariana Trench, northwest Pacific' },
    adaptations: [
      { zh: '和其他钩虾一样，能很快聚集到沉下来的食物旁边', en: 'Like its relatives, it gathers quickly at any food that sinks down' },
    ],
    kidLine: { zh: '请保持大海干净，这样我就不会吃到塑料啦！', en: "Please keep the ocean clean so I don't eat plastic!" },
    facts: [
      {
        zh: '它在2020年被命名，名字来自科学家在它肚子里发现的一根微小塑料纤维。',
        en: 'It was named in 2020 after scientists found a tiny plastic fibre inside one of them.',
      },
      {
        zh: '它是在马里亚纳海沟约6,000–6,900米深处用诱饵陷阱采集到的。',
        en: 'It was collected with baited traps about 6,000–6,900 m deep in the Mariana Trench.',
      },
    ],
    art: { plan: 'shrimp', variant: 'amphipod', palette: { body: '#eeb79e', belly: '#f5d2c0', accent: '#d98d6c' } },
    sources: ['worms', 'uwa-minderoo'],
    uncertain: {
      zh: '目前只知道它在马里亚纳海沟一处被采集过，大小为大致估计。',
      en: 'It is known only from one area of the Mariana Trench; its size is approximate.',
    },
  },
  {
    id: 'kermadec-snailfish',
    category: 'fish',
    name: { zh: '克马德克狮子鱼', en: 'Kermadec Snailfish' },
    scientific: 'Notoliparis kermadecensis',
    depth: { typical: [6450, 7560], observed: [5879, 7669] },
    displayDepth: 6950,
    size: { lengthM: 0.2, maxM: 0.258 },
    diet: { zh: '端足类等小型甲壳动物', en: 'Amphipods and other small crustaceans' },
    distribution: { zh: '西南太平洋克马德克海沟', en: 'Kermadec Trench, southwest Pacific' },
    adaptations: [
      { zh: '柔软、没有鳞片的身体能承受巨大的水压', en: 'A soft, scaleless body copes with enormous water pressure' },
    ],
    kidLine: { zh: '我是住在南半球最深海沟里的一条小鱼！', en: "I'm a little fish living in a super-deep trench in the south!" },
    facts: [
      {
        zh: '2009年科学家在约7,560米深处拍到了一群它们。',
        en: 'In 2009 scientists filmed a group of them about 7,560 m deep.',
      },
      {
        zh: '它在自己的深度范围里很常见，却只被捕获过很少几次。',
        en: 'It is common at its depths, yet has only rarely been caught.',
      },
    ],
    art: {
      plan: 'fish',
      variant: 'snailfish',
      elongation: 3.4,
      tail: 'tapered',
      dorsal: 'long',
      eye: 'small',
      translucent: true,
      palette: { body: '#e8d3d0', belly: '#f2e3e0', fin: '#e4cfcc' },
    },
    sources: ['fishbase', 'uwa-minderoo'],
  },
  {
    id: 'mariana-snailfish',
    category: 'fish',
    name: { zh: '超深渊狮子鱼', en: 'Mariana Snailfish' },
    scientific: 'Pseudoliparis swirei',
    depth: {
      typical: [6900, 8000],
      observed: [6198, 8178],
      record: {
        m: 7966,
        note: {
          zh: '2014年在马里亚纳海沟7,966米处被捕获，曾是捕获最深的鱼。',
          en: 'Caught at 7,966 m in the Mariana Trench in 2014, then the deepest fish ever caught.',
        },
      },
    },
    displayDepth: 7450,
    size: { lengthM: [0.09, 0.24], maxM: 0.288 },
    diet: { zh: '端足类等小型甲壳动物', en: 'Amphipods and other small crustaceans' },
    distribution: { zh: '西太平洋马里亚纳海沟', en: 'Mariana Trench, western Pacific' },
    adaptations: [
      {
        zh: '身体软软的、骨头也不完全硬化，能适应巨大的水压',
        en: 'A soft body and partly unhardened bones help it handle crushing pressure',
      },
      { zh: '它是海沟里的顶级捕食者，没有鱼和它竞争', en: 'It is a top hunter in the trench, with few competitors' },
    ],
    kidLine: { zh: '我是一条软软的小鱼，比其他任何鱼都住得更深！', en: "I'm a soft little fish who lives deeper than any other fish!" },
    facts: [
      {
        zh: '它在2017年被正式命名，名字纪念"挑战者号"考察船上的军官赫伯特·斯威尔。',
        en: 'It was officially named in 2017 after Herbert Swire, an officer on the HMS Challenger expedition.',
      },
      {
        zh: '2022年，它的一位狮子鱼亲戚在伊豆-小笠原海沟8,336米处被拍到，是有史以来见过最深的鱼。',
        en: 'In 2022 a young snailfish cousin was filmed at 8,336 m in the Izu-Ogasawara Trench, the deepest fish ever seen.',
      },
      { zh: '它的卵很大，直径可达约9毫米。', en: 'Its eggs are large, up to about 9 mm across.' },
    ],
    art: {
      plan: 'fish',
      variant: 'snailfish',
      elongation: 3.2,
      tail: 'tapered',
      dorsal: 'long',
      eye: 'small',
      translucent: true,
      palette: { body: '#f2c6cf', belly: '#f8dde3', fin: '#efd0d6' },
    },
    foods: ['shrimp', 'seagrass', 'seals'],
    sources: ['fishbase', 'uwa-minderoo', 'nhm'],
    star: true,
  },
  {
    id: 'japan-trench-snailfish',
    category: 'fish',
    name: { zh: '日本海沟狮子鱼', en: 'Japan Trench Snailfish' },
    scientific: 'Pseudoliparis belyaevi',
    depth: {
      typical: [6380, 8336],
      record: {
        m: 8022,
        note: {
          zh: '2022年在日本海沟8,022米处用陷阱捕获两条，是人类捕获过最深的鱼。',
          en: 'Two were caught in traps at 8,022 m in the Japan Trench in 2022, the deepest fish ever caught.',
        },
      },
    },
    displayDepth: 7900,
    size: { lengthM: 0.1, maxM: 0.108 },
    diet: { zh: '端足类等小型甲壳动物', en: 'Amphipods and other small crustaceans' },
    distribution: { zh: '西北太平洋日本海沟北部', en: 'Northern Japan Trench, northwest Pacific' },
    adaptations: [
      { zh: '果冻般柔软的身体适应了极高的水压和寒冷', en: 'A jelly-soft body suits extreme pressure and cold' },
    ],
    kidLine: { zh: '我是人们从最深的地方捉到的鱼！', en: "I'm the fish caught from the deepest place ever!" },
    facts: [
      {
        zh: '这是人类第一次从8,000米以下捕获到鱼。',
        en: 'This was the first time any fish was caught from below 8,000 m.',
      },
      {
        zh: '这次考察由西澳大学明德鲁深海研究中心与东京海洋大学合作完成。',
        en: 'The expedition was a team effort by the Minderoo-UWA Deep Sea Research Centre and Tokyo University of Marine Science and Technology.',
      },
    ],
    art: {
      plan: 'fish',
      variant: 'snailfish',
      elongation: 3.3,
      tail: 'tapered',
      dorsal: 'long',
      eye: 'small',
      translucent: true,
      palette: { body: '#f0cdd2', belly: '#f7e2e5', fin: '#eccfd4' },
    },
    sources: ['fishbase', 'uwa-minderoo'],
    links: [
      {
        title: 'FishBase – Pseudoliparis belyaevi',
        url: 'https://www.fishbase.se/summary/SpeciesSummary.php?genusname=Pseudoliparis&speciesname=belyaevi',
      },
    ],
    uncertain: {
      zh: 'FishBase 列出的8,336米上限可能包括了伊豆-小笠原海沟那条尚未确定种类的狮子鱼。',
      en: "FishBase's 8,336 m upper limit may include the still-unidentified snailfish filmed in the Izu-Ogasawara Trench.",
    },
  },
  {
    id: 'hadal-tube-worms',
    category: 'other',
    name: { zh: '超深渊管虫', en: 'Hadal Tube Worms' },
    scientific: 'Siboglinidae (hadal species)',
    depth: { typical: [5800, 9533] },
    displayDepth: 8450,
    size: { lengthM: [0.1, 0.3], note: { zh: '大致的管长，物种间不同', en: 'approximate tube length; varies by species' } },
    diet: { zh: '体内共生细菌利用甲烷和硫化物制造的养分', en: 'Nutrients made by bacteria inside them from methane and sulphide' },
    distribution: {
      zh: '西北太平洋千岛-堪察加海沟和阿留申海沟的冷泉区',
      en: 'Cold seeps in the Kuril–Kamchatka and Aleutian trenches, northwest Pacific',
    },
    adaptations: [
      { zh: '没有嘴和肠子，靠体内的细菌"做饭"', en: 'With no mouth or gut, it relies on bacteria inside it to make food' },
      { zh: '住在自己分泌的细长管子里', en: 'It lives inside a thin tube it builds itself' },
    ],
    kidLine: { zh: '我没有嘴巴，我身体里的小细菌帮我做饭！', en: 'I have no mouth; tiny bacteria inside me make my food!' },
    facts: [
      {
        zh: '2024年，中国"奋斗者"号载人潜水器在深达9,533米处发现了成片的管虫"草地"。',
        en: "In 2024 China's crewed submersible Fendouzhe found whole meadows of these worms as deep as 9,533 m.",
      },
      {
        zh: '这些靠化学能生活的群落沿海沟绵延约2,500公里，研究于2025年发表在《自然》杂志上。',
        en: 'These chemical-powered communities stretch about 2,500 km along the trenches (published in Nature, 2025).',
      },
    ],
    art: { plan: 'other', variant: 'tube-worm', palette: { body: '#e6d9c6', accent: '#c79b74' } },
    foods: ['bacteria', 'fish', 'seagrass'],
    sources: ['worms'],
    uncertain: {
      zh: '这些管虫的具体种类和大小还在研究中，深度范围来自2024年的考察。',
      en: 'Exact species and sizes are still being studied; the depth range comes from the 2024 dives.',
    },
  },
  {
    id: 'hadal-sea-lily',
    category: 'other',
    name: { zh: '超深渊海百合', en: 'Hadal Sea Lily' },
    scientific: 'Bathycrinus (hadal species)',
    depth: {
      typical: [6400, 9700],
      record: {
        m: 9735,
        note: {
          zh: '新种 Bathycrinus kirilli 采自伊豆-小笠原海沟约9,715–9,735米，是已知最深的海百合。',
          en: 'Bathycrinus kirilli was collected at about 9,715–9,735 m in the Izu-Ogasawara Trench, the deepest crinoid known.',
        },
      },
    },
    displayDepth: 9000,
    size: { lengthM: [0.1, 0.4], note: { zh: '含茎的大致高度', en: 'approximate height incl. stalk' } },
    diet: { zh: '用羽毛状的腕从水中捕捉漂浮的食物颗粒', en: 'Food particles caught from the water with feathery arms' },
    distribution: { zh: '西北太平洋等地的海沟', en: 'Trenches of the northwest Pacific and elsewhere' },
    adaptations: [
      { zh: '用长长的茎固定在岩石上，张开羽毛般的腕迎着水流', en: 'A long stalk anchors it to rock while feathery arms open into the current' },
    ],
    kidLine: { zh: '我看起来像一朵花，其实我是一种动物！', en: 'I look like a flower, but I am really an animal!' },
    facts: [
      {
        zh: '2009年，科学家在伊豆-小笠原海沟9,000多米深处拍到了密密麻麻的海百合群。',
        en: 'In 2009 scientists filmed crowded meadows of sea lilies more than 9,000 m deep in the Izu-Ogasawara Trench.',
      },
      { zh: '它们只长在坚硬的岩石上，不长在软泥里。', en: 'They grow only on hard rock, not on soft mud.' },
      { zh: '海百合是海星和海胆的亲戚。', en: 'Sea lilies are relatives of sea stars and sea urchins.' },
    ],
    art: { plan: 'other', variant: 'sea-lily', palette: { body: '#efe5d4', accent: '#d9c7aa' } },
    sources: ['jamstec', 'worms'],
    uncertain: {
      zh: '超深渊海百合有好几种，大小数据很少。',
      en: 'Several hadal species exist, and size data are scarce.',
    },
  },
  {
    id: 'hadal-sea-anemone',
    category: 'other',
    name: { zh: '超深渊海葵', en: 'Hadal Sea Anemone' },
    scientific: 'Galatheanthemum (several species)',
    depth: { typical: [5900, 10700] },
    displayDepth: 9460,
    size: { lengthM: [0.05, 0.2], note: { zh: '粗略估计', en: 'rough estimate' } },
    diet: { zh: '用触手捕捉漂来的小颗粒和小动物', en: 'Drifting particles and tiny animals caught with tentacles' },
    distribution: { zh: '太平洋和大西洋的海沟，包括马里亚纳海沟', en: 'Trenches of the Pacific and Atlantic, including the Mariana Trench' },
    adaptations: [
      { zh: '身体藏在自己分泌的管子里，只伸出一圈触手', en: 'Its body sits in a tube it makes, with only a ring of tentacles poking out' },
    ],
    kidLine: { zh: '我像一朵软软的花，在海沟底部挥动小触手！', en: 'I wave my soft tentacles like a flower at the bottom of a trench!' },
    facts: [
      {
        zh: '2020年，科学家在马里亚纳海沟9,462米深处采集到了一只这类海葵。',
        en: 'In 2020 scientists collected one of these anemones 9,462 m deep in the Mariana Trench.',
      },
      {
        zh: '这一属的海葵只生活在约5,900–10,700米的超深渊海沟里。',
        en: 'Anemones in this genus live only in trenches, about 5,900–10,700 m deep.',
      },
    ],
    art: { plan: 'other', variant: 'anemone', palette: { body: '#f0dcd2', accent: '#e0b8a8' } },
    sources: ['worms'],
    uncertain: {
      zh: '这一属的生物学几乎不清楚，大小为粗略估计。',
      en: 'Very little is known about this genus; size is a rough estimate.',
    },
  },
  {
    id: 'hadal-sea-cucumber',
    category: 'other',
    name: { zh: '超深渊海参', en: 'Hadal Sea Cucumber' },
    scientific: 'Myriotrochidae (several species)',
    depth: {
      typical: [6000, 10700],
      record: {
        m: 10730,
        note: {
          zh: '1977年在汤加海沟约10,730米处采到的 Prototrochus bruuni，是已知最深的棘皮动物。',
          en: 'Prototrochus bruuni was collected at about 10,730 m in the Tonga Trench in 1977, the deepest echinoderm known.',
        },
      },
    },
    displayDepth: 9900,
    size: { lengthM: [0.01, 0.05], note: { zh: '粗略估计，多为小型种', en: 'rough estimate; mostly small species' } },
    diet: { zh: '海沟底部泥中的有机碎屑', en: 'Food bits in trench-floor mud' },
    distribution: { zh: '太平洋的深海海沟，如汤加海沟和菲律宾海沟', en: 'Deep Pacific trenches such as the Tonga and Philippine trenches' },
    adaptations: [
      { zh: '吞下泥巴，消化其中的有机物，再把干净的沙泥排出', en: 'Swallows mud, digests the food in it and leaves clean sediment behind' },
    ],
    kidLine: { zh: '我是住得最深的海参，在海底慢慢吃泥巴！', en: "I'm the deepest-living sea cucumber, slowly eating mud!" },
    facts: [
      {
        zh: '海参是海沟最深处最常见的大型动物之一。',
        en: 'Sea cucumbers are among the most common larger animals at the bottom of trenches.',
      },
      {
        zh: '这一科的成员被记录到超过10,000米深。',
        en: 'Members of this family have been recorded deeper than 10,000 m.',
      },
    ],
    art: { plan: 'other', variant: 'sea-cucumber', translucent: true, palette: { body: '#f1e9df', accent: '#ddcfbd' } },
    sources: ['worms'],
    uncertain: {
      zh: '超深渊海参标本稀少，大小和深度范围都只是粗略概括。',
      en: 'Hadal sea cucumber specimens are rare; size and range are rough summaries.',
    },
  },
  {
    id: 'challenger-deep-amphipod',
    category: 'crustacean',
    name: { zh: '挑战者深渊钩虾', en: 'Challenger Deep Amphipod' },
    scientific: 'Hirondellea gigas',
    depth: {
      typical: [8000, 10900],
      record: {
        m: 10897,
        note: {
          zh: '在马里亚纳海沟挑战者深渊约10,897米处被采集，那里是海洋最深处。',
          en: 'Collected at about 10,897 m in the Challenger Deep, the deepest point in the ocean.',
        },
      },
    },
    displayDepth: 10350,
    size: { lengthM: [0.02, 0.05], maxM: 0.05 },
    diet: { zh: '沉下来的尸体和植物碎屑，甚至木头', en: 'Sinking carcasses and plant debris, even wood' },
    distribution: { zh: '马里亚纳、菲律宾、伊豆-小笠原和日本海沟的最深处', en: 'Deepest parts of the Mariana, Philippine, Izu-Ogasawara and Japan trenches' },
    adaptations: [
      {
        zh: '肚子里有很强的消化酶，能把沉下来的木头和植物分解成糖',
        en: 'Powerful gut enzymes break down sunken wood and plants into sugar',
      },
    ],
    kidLine: { zh: '我住在大海最最深的地方！', en: 'I live at the very, very deepest spot in the ocean!' },
    facts: [
      {
        zh: '在挑战者深渊，一个诱饵陷阱三小时内就捉到了将近200只。',
        en: 'In the Challenger Deep, one baited trap caught nearly 200 of them in three hours.',
      },
      {
        zh: '它长约5厘米，是海边沙蚤的两倍多。',
        en: 'At about 5 cm long, it is more than twice the size of beach sand hoppers.',
      },
    ],
    art: { plan: 'shrimp', variant: 'amphipod', palette: { body: '#f3eee4', belly: '#f8f4ec', accent: '#e2d6c2' } },
    foods: ['carrion', 'seals', 'coral'],
    sources: ['jamstec', 'worms'],
  },
  {
    id: 'foraminifera',
    category: 'other',
    name: { zh: '有孔虫', en: 'Foraminifera' },
    scientific: 'Foraminifera (soft-walled hadal species)',
    depth: { typical: [0, 10900] },
    displayDepth: 10850,
    size: { lengthM: 0.0005, note: { zh: '单个细胞，多数不到1毫米', en: 'single cell, most under 1 mm' } },
    diet: { zh: '细菌和有机颗粒', en: 'Bacteria and organic particles' },
    distribution: { zh: '从海岸到最深海沟的所有海洋', en: 'Every ocean, from the shore to the deepest trenches' },
    adaptations: [
      {
        zh: '最深处的种类外壳是软的有机质，而不是会溶解的碳酸钙',
        en: 'The deepest kinds have soft organic shells instead of chalky ones that would dissolve',
      },
    ],
    kidLine: { zh: '我只有一个小小的细胞，住在大海最深的地方！', en: "I'm one tiny cell living at the deepest bottom of the sea!" },
    facts: [
      {
        zh: '日本海洋研究开发机构的"海沟号"潜水器在挑战者深渊10,896米处采到了大量有孔虫。',
        en: "JAMSTEC's Kaiko robot found lots of foraminifera 10,896 m deep in the Challenger Deep.",
      },
      {
        zh: '那次样本中有400多个活的有孔虫，大多是软壳的种类。',
        en: 'The samples held more than 400 living forams, mostly soft-shelled kinds.',
      },
    ],
    art: { plan: 'other', variant: 'plankton', translucent: true, palette: { body: '#efe6d6', accent: '#d8c8ae' } },
    sources: ['jamstec', 'nhm'],
    uncertain: {
      zh: '这是一个巨大类群的概括；最深处的许多种类还没有正式命名。',
      en: 'This summarises a huge group; many of the deepest kinds are not yet named.',
    },
  },
];
