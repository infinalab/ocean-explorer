import { useState, type ComponentType } from 'react';
import { Modal } from '../ui/Modal';
import { closeSheet, openSheet } from '../lib/ui';
import { T } from '../lib/i18n';
import type { Bi } from '../data/schema';
import { Icon, type IconName } from '../ui/Icon';
import { FeedAnimals, FindAnimal, HideAndSeek, MysteryCreature, OceanSounds, WhoIsBigger, WhoLivesDeeper } from './games';
import { sfx } from '../lib/audio';

interface GameDef {
  id: string;
  title: Bi;
  icon: IconName;
  color: string;
  C: ComponentType;
}

/** Registry: add a mini-game by appending here. */
export const GAMES: GameDef[] = [
  { id: 'find', title: { zh: '找一找', en: 'Find the Animal' }, icon: 'search', color: '#3fc6e0', C: FindAnimal },
  { id: 'bigger', title: { zh: '谁更大？', en: 'Who Is Bigger?' }, icon: 'ruler', color: '#ffc94a', C: WhoIsBigger },
  { id: 'deeper', title: { zh: '谁住得更深？', en: 'Who Lives Deeper?' }, icon: 'down', color: '#7f8cff', C: WhoLivesDeeper },
  { id: 'sounds', title: { zh: '海洋的声音', en: 'Ocean Sounds' }, icon: 'music', color: '#ff9fb0', C: OceanSounds },
  { id: 'hide', title: { zh: '深海捉迷藏', en: 'Deep Sea Hide and Seek' }, icon: 'flashlight', color: '#6fffd0', C: HideAndSeek },
  { id: 'feed', title: { zh: '海洋动物吃什么？', en: 'Feed the Ocean Animals' }, icon: 'heart', color: '#ffb38a', C: FeedAnimals },
  { id: 'mystery', title: { zh: '神秘海洋生物', en: 'Mystery Creature' }, icon: 'sparkle', color: '#c58bff', C: MysteryCreature },
];

export default function GameHub({ initial }: { initial?: string }) {
  const [id, setId] = useState<string | undefined>(initial);
  const game = GAMES.find((g) => g.id === id);
  if (game)
    return (
      <Modal title={game.title} onClose={closeSheet} onBack={() => setId(undefined)} wide testid={`game-${game.id}`}>
        <game.C />
      </Modal>
    );
  return (
    <Modal title={{ zh: '小游戏', en: 'Mini-Games' }} onClose={closeSheet} onBack={() => openSheet({ kind: 'menu' })} wide testid="games">
      <div className="tiles games">
        {GAMES.map((g) => (
          <button key={g.id} type="button" className="tile" style={{ ['--tile' as string]: g.color }} onClick={() => { sfx('tap'); setId(g.id); }} data-testid={`game-tile-${g.id}`}>
            <span className="tile-icon">
              <Icon name={g.icon} size={34} />
            </span>
            <span className="tile-title">
              <T v={g.title} />
            </span>
          </button>
        ))}
      </div>
      <p className="hint center">
        <T v={{ zh: '没有时间限制，可以一直玩，答错了也没关系！', en: 'No timers, play as long as you like, and mistakes are okay!' }} />
      </p>
    </Modal>
  );
}
