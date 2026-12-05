import type { Bi } from '../data/schema';

export interface TourStop {
  depth: number;
  creature?: string;
  discovery?: string;
  line: Bi;
}

export interface Tour {
  id: 'short' | 'long';
  title: Bi;
  desc: Bi;
  stops: TourStop[];
}

/* Creature ids must exist in the dataset (checked by tests). */
export const TOURS: Tour[] = [
  {
    id: 'short',
    title: { zh: '小小探险（约3分钟）', en: 'Little Expedition (~3 min)' },
    desc: { zh: '从海面到最深处，看看最有名的海洋动物。', en: 'Surface to the deepest place, meeting famous animals.' },
    stops: [
      { depth: 12, creature: 'clownfish', line: { zh: '我们出发啦！看，小丑鱼住在海葵里。', en: "Let's go! Look, a clownfish lives among anemones." } },
      { depth: 39, creature: 'blue-whale', line: { zh: '这是蓝鲸，地球上有史以来最大的动物！', en: 'This is a blue whale, the biggest animal that has ever lived!' } },
      { depth: 300, line: { zh: '光线越来越暗，我们进入了暮光层。', en: 'It is getting darker. We are in the twilight zone.' } },
      { depth: 660, creature: 'barreleye', line: { zh: '管眼鱼的头是透明的，眼睛会往上看！', en: 'The barreleye has a see-through head and eyes that look up!' } },
      { depth: 1420, creature: 'humpback-anglerfish', line: { zh: '鮟鱇鱼带着一盏小灯，在黑暗里找食物。', en: 'The anglerfish carries a little light to find food in the dark.' } },
      { depth: 3700, creature: 'dumbo-octopus', line: { zh: '小飞象章鱼扇动像耳朵一样的鳍游泳。', en: 'The dumbo octopus flaps ear-like fins to swim.' } },
      { depth: 7450, creature: 'mariana-snailfish', line: { zh: '超深渊狮子鱼住在深深的海沟里。', en: 'Snailfish live way down in the deep trenches.' } },
      { depth: 10935, line: { zh: '我们到了挑战者深渊，地球上已知最深的地方！', en: 'We made it to Challenger Deep, the deepest known place on Earth!' } },
    ],
  },
  {
    id: 'long',
    title: { zh: '深海大探险（约10分钟）', en: 'Grand Deep-Sea Expedition (~10 min)' },
    desc: { zh: '一路讲解科学发现和奇妙动物。', en: 'Science discoveries and amazing animals all the way down.' },
    stops: [
      { depth: 6, creature: 'sea-otter', line: { zh: '海獭喜欢仰躺着漂在水面上。', en: 'Sea otters like to float on their backs.' } },
      { depth: 25, discovery: 'colors', line: { zh: '越往下潜，红色最先消失。', en: 'As we dive, red is the first color to disappear.' } },
      { depth: 33, creature: 'green-sea-turtle', line: { zh: '绿海龟吃海草，可以活很多年。', en: 'Green sea turtles eat seagrass and can live a long time.' } },
      { depth: 45, discovery: 'reef', line: { zh: '珊瑚礁是许多小动物一起建造的城市。', en: 'Coral reefs are cities built by tiny animals.' } },
      { depth: 93, creature: 'pufferfish', line: { zh: '河豚遇到危险会把自己胀成一个球！', en: 'A pufferfish puffs into a ball when it is in danger!' } },
      { depth: 102, creature: 'whale-shark', line: { zh: '鲸鲨是最大的鱼，但它只吃很小的浮游生物。', en: 'The whale shark is the biggest fish, but it eats tiny plankton.' } },
      { depth: 160, discovery: 'pressure', line: { zh: '每往下10米，水压就多一个大气压。', en: 'Every 10 metres, the water pushes one more atmosphere.' } },
      { depth: 275, creature: 'chambered-nautilus', line: { zh: '鹦鹉螺用壳里的气室上浮和下沉。', en: 'The nautilus uses chambers in its shell to rise and sink.' } },
      { depth: 420, discovery: 'migration', line: { zh: '每天晚上，很多动物游到上面吃东西。', en: 'Every night, many animals swim up to eat.' } },
      { depth: 450, creature: 'greenland-shark', line: { zh: '格陵兰鲨可能活几百年！', en: 'Greenland sharks may live for hundreds of years!' } },
      { depth: 695, creature: 'comb-jelly', line: { zh: '栉水母身上闪着彩虹一样的光。', en: 'Comb jellies shimmer with rainbow colors.' } },
      { depth: 905, creature: 'giant-oarfish', line: { zh: '皇带鱼是世界上最长的硬骨鱼。', en: 'The oarfish is the longest bony fish in the world.' } },
      { depth: 995, creature: 'giant-squid', line: { zh: '大王乌贼有篮球那么大的眼睛！', en: 'Giant squid have eyes as big as a basketball!' } },
      { depth: 1020, creature: 'vampire-squid', line: { zh: '吸血乌贼其实很温和，吃海洋雪。', en: 'The vampire squid is actually gentle and eats marine snow.' } },
      { depth: 1100, creature: 'sperm-whale', line: { zh: '抹香鲸能潜到很深的地方找乌贼。', en: 'Sperm whales dive very deep to find squid.' } },
      { depth: 1250, discovery: 'snow', line: { zh: '看，深海在下"雪"！', en: 'Look, it is snowing in the deep!' } },
      { depth: 2400, discovery: 'vents', line: { zh: '热液喷口的动物不靠阳光生活。', en: 'Animals at hydrothermal vents live without sunlight.' } },
      { depth: 3150, discovery: 'whale-fall', line: { zh: '鲸落能养活很多动物很多年。', en: 'A whale fall feeds many animals for years.' } },
      { depth: 3800, discovery: 'titanic', line: { zh: '泰坦尼克号就躺在这么深的地方。', en: 'The Titanic rests about this deep.' } },
      { depth: 4420, creature: 'sea-pig', line: { zh: '海猪是一种在海底散步的海参。', en: 'Sea pigs are sea cucumbers that walk on the seafloor.' } },
      { depth: 6150, creature: 'supergiant-amphipod', line: { zh: '超级大的端足类，像一只巨大的虾！', en: 'A supergiant amphipod, like a giant shrimp!' } },
      { depth: 8849, line: { zh: '这里的深度和珠穆朗玛峰的高度一样！', en: 'This depth equals the height of Mount Everest!' } },
      { depth: 10935, line: { zh: '挑战者深渊！只有很少的人来过这里。', en: 'Challenger Deep! Only a few people have ever been here.' } },
    ],
  },
];
