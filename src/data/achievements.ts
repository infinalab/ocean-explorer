import type { Bi } from './schema';
import type { Progress } from '../lib/storage';
import { CREATURE_BY_ID } from './creatures';

export interface Achievement {
  id: string;
  title: Bi;
  desc: Bi;
  test: (p: Progress) => boolean;
}

const countWhere = (p: Progress, f: (id: string) => boolean) => Object.keys(p.discovered).filter(f).length;
const isShark = (id: string) => {
  const c = CREATURE_BY_ID[id];
  return !!c && c.art.plan === 'shark';
};
const isJelly = (id: string) => CREATURE_BY_ID[id]?.category === 'jelly';
const isWhale = (id: string) => CREATURE_BY_ID[id]?.art.plan === 'cetacean';

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-dive', title: { zh: '第一次潜水', en: 'First Dive' }, desc: { zh: '潜入大海', en: 'Dive into the ocean' }, test: (p) => p.maxDepth >= 5 },
  { id: 'first-friend', title: { zh: '第一个海洋朋友', en: 'First Ocean Friend' }, desc: { zh: '发现第一种动物', en: 'Discover your first animal' }, test: (p) => Object.keys(p.discovered).length >= 1 },
  { id: 'shark-explorer', title: { zh: '鲨鱼探险家', en: 'Shark Explorer' }, desc: { zh: '发现3种鲨鱼', en: 'Discover 3 kinds of sharks' }, test: (p) => countWhere(p, isShark) >= 3 },
  { id: 'jellyfish-hunter', title: { zh: '水母发现者', en: 'Jellyfish Hunter' }, desc: { zh: '发现3种水母', en: 'Discover 3 kinds of jellies' }, test: (p) => countWhere(p, isJelly) >= 3 },
  { id: 'whale-expert', title: { zh: '鲸鱼小专家', en: 'Whale Expert' }, desc: { zh: '发现3种鲸和海豚', en: 'Discover 3 whales or dolphins' }, test: (p) => countWhere(p, isWhale) >= 3 },
  { id: 'into-darkness', title: { zh: '进入黑暗世界', en: 'Into the Darkness' }, desc: { zh: '潜到阳光到不了的地方', en: 'Dive below where sunlight reaches' }, test: (p) => p.maxDepth >= 1000 },
  { id: 'meters-1000', title: { zh: '千米潜水员', en: '1,000 Meters' }, desc: { zh: '潜到1,000米', en: 'Reach 1,000 m' }, test: (p) => p.maxDepth >= 1000 },
  { id: 'photographer', title: { zh: '海洋摄影师', en: 'Ocean Photographer' }, desc: { zh: '给10种动物拍照', en: 'Photograph 10 animals' }, test: (p) => Object.values(p.discovered).filter((d) => d.photo).length >= 10 },
  { id: 'game-friend', title: { zh: '游戏小达人', en: 'Game Star' }, desc: { zh: '在游戏里答对10次', en: 'Get 10 answers right in games' }, test: (p) => p.gamesWon >= 10 },
  { id: 'meters-10000', title: { zh: '万米探险家', en: '10,000 Meters' }, desc: { zh: '潜到10,000米', en: 'Reach 10,000 m' }, test: (p) => p.maxDepth >= 10000 },
  { id: 'master', title: { zh: '深海探险大师', en: 'Master of the Deep' }, desc: { zh: '到达挑战者深渊并发现50种动物', en: 'Reach Challenger Deep and discover 50 animals' }, test: (p) => p.reachedBottom > 0 && Object.keys(p.discovered).length >= 50 },
];
