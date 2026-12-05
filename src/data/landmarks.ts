import type { Bi } from './schema';

/**
 * Depth milestones for making scale tangible. `heightM` objects are compared
 * as if stood upright in the ocean (top at the surface). Figures are rounded
 * from widely published values; see `note` where a value needs context.
 */
export type LandmarkKind = 'object' | 'record' | 'fact';
export type LandmarkIcon =
  | 'child'
  | 'pool'
  | 'bus'
  | 'liberty'
  | 'goldengate'
  | 'eiffel'
  | 'empire'
  | 'burj'
  | 'everest'
  | 'diver'
  | 'sub'
  | 'ship'
  | 'whale'
  | 'flag'
  | 'wave';

export interface Landmark {
  id: string;
  depth: number;
  kind: LandmarkKind;
  icon: LandmarkIcon;
  title: Bi;
  text: Bi;
  heightM?: number;
}

export const LANDMARKS: Landmark[] = [
  { id: 'child', depth: 1.1, kind: 'object', icon: 'child', heightM: 1.1, title: { zh: '一个小朋友', en: 'A child' }, text: { zh: '4岁的小朋友大约1米多高。', en: 'A 4-year-old is about 1 metre tall.' } },
  { id: 'pool', depth: 3, kind: 'object', icon: 'pool', heightM: 3, title: { zh: '深水游泳池', en: 'Deep end of a pool' }, text: { zh: '游泳池最深的地方大约3米。', en: 'The deep end of a big pool is about 3 m.' } },
  { id: 'bus', depth: 12, kind: 'object', icon: 'bus', heightM: 12, title: { zh: '一辆竖起来的校车', en: 'A school bus, standing up' }, text: { zh: '一辆大校车大约12米长。', en: 'A big school bus is about 12 m long.' } },
  { id: 'liberty', depth: 93, kind: 'object', icon: 'liberty', heightM: 93, title: { zh: '自由女神像', en: 'Statue of Liberty' }, text: { zh: '从地面到火炬顶端约93米。', en: 'About 93 m from the ground to the tip of the torch.' } },
  { id: 'freedive', depth: 214, kind: 'record', icon: 'diver', title: { zh: '自由潜水纪录', en: 'Breath-hold diving record' }, text: { zh: '2007年，一位潜水员只憋一口气潜到了约214米（无限制级）。', en: 'In 2007 a diver reached about 214 m on a single breath ("no limits" category).' } },
  { id: 'goldengate', depth: 227, kind: 'object', icon: 'goldengate', heightM: 227, title: { zh: '金门大桥桥塔', en: 'Golden Gate Bridge tower' }, text: { zh: '金门大桥的桥塔高出水面约227米。', en: 'Its towers rise about 227 m above the water.' } },
  { id: 'eiffel', depth: 330, kind: 'object', icon: 'eiffel', heightM: 330, title: { zh: '埃菲尔铁塔', en: 'Eiffel Tower' }, text: { zh: '埃菲尔铁塔约330米高。', en: 'The Eiffel Tower is about 330 m tall.' } },
  { id: 'scuba', depth: 332, kind: 'record', icon: 'diver', title: { zh: '水肺潜水纪录', en: 'Scuba diving record' }, text: { zh: '2014年，一位潜水员背着气瓶潜到了约332米。', en: 'In 2014 a scuba diver reached about 332 m.' } },
  { id: 'empire', depth: 443, kind: 'object', icon: 'empire', heightM: 443, title: { zh: '帝国大厦', en: 'Empire State Building' }, text: { zh: '算上天线，帝国大厦约443米高。', en: 'Including its antenna, about 443 m tall.' } },
  { id: 'burj', depth: 828, kind: 'object', icon: 'burj', heightM: 828, title: { zh: '哈利法塔', en: 'Burj Khalifa' }, text: { zh: '世界最高的大楼，约828米。', en: 'The tallest building in the world, about 828 m.' } },
  { id: 'cuvier', depth: 2992, kind: 'record', icon: 'whale', title: { zh: '哺乳动物潜水纪录', en: 'Deepest mammal dive' }, text: { zh: '一头柯氏喙鲸曾被记录潜到约2,992米（2014年研究）。', en: "A Cuvier's beaked whale was recorded diving to about 2,992 m (2014 study)." } },
  { id: 'average', depth: 3700, kind: 'fact', icon: 'wave', title: { zh: '海洋的平均深度', en: 'Average ocean depth' }, text: { zh: '海洋平均大约3,700米深。', en: 'The ocean is about 3,700 m deep on average.' } },
  { id: 'titanic', depth: 3800, kind: 'fact', icon: 'ship', title: { zh: '泰坦尼克号残骸', en: 'Titanic wreck' }, text: { zh: '泰坦尼克号残骸躺在约3,800米深的海底，1985年被找到。', en: 'The Titanic wreck rests about 3,800 m down. It was found in 1985.' } },
  { id: 'alvin', depth: 6500, kind: 'record', icon: 'sub', title: { zh: '"阿尔文号"深潜器', en: 'Submersible Alvin' }, text: { zh: '著名的载人深潜器"阿尔文号"现在可以下潜到6,500米。', en: 'The famous research submersible Alvin can now dive to 6,500 m.' } },
  { id: 'jiaolong', depth: 7062, kind: 'record', icon: 'sub', title: { zh: '"蛟龙号"', en: 'Jiaolong' }, text: { zh: '2012年，中国"蛟龙号"载人深潜器下潜到7,062米。', en: "In 2012 China's crewed submersible Jiaolong reached 7,062 m." } },
  { id: 'everest', depth: 8849, kind: 'object', icon: 'everest', heightM: 8849, title: { zh: '珠穆朗玛峰', en: 'Mount Everest' }, text: { zh: '世界最高的山约8,849米。把它放进最深的海沟里，山顶还会在水下2,000多米！', en: "The world's tallest mountain is about 8,849 m. Put it in the deepest trench and its peak would still be over 2,000 m underwater!" } },
  { id: 'fendouzhe', depth: 10909, kind: 'record', icon: 'sub', title: { zh: '"奋斗者号"', en: 'Fendouzhe' }, text: { zh: '2020年，中国"奋斗者号"在马里亚纳海沟下潜到10,909米。', en: "In 2020 China's Fendouzhe reached 10,909 m in the Mariana Trench." } },
  { id: 'challenger', depth: 10935, kind: 'fact', icon: 'flag', title: { zh: '挑战者深渊', en: 'Challenger Deep' }, text: { zh: '地球上已知最深的地方，约10,935米（不同测量结果略有差别）。', en: 'The deepest known place on Earth, about 10,935 m (measurements differ slightly).' } },
];
