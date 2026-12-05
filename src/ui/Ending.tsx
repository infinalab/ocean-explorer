import { useMemo, useRef, useState } from 'react';
import { Modal } from './Modal';
import { closeSheet, openSheet } from '../lib/ui';
import { T, txt, useLang } from '../lib/i18n';
import { useStore } from '../lib/store';
import { progressStore, settingsStore } from '../lib/storage';
import { CREATURES, CREATURE_BY_ID } from '../data/creatures';
import { CreatureArt } from '../creatures/art';
import { Icon } from './Icon';
import { glideToDepth } from '../scene/camera';
import { fmtDepth } from '../lib/units';
import { SpeakButton, biItems } from './Speak';
import { recordDive } from '../lib/progress';

const CLOSING = {
  zh: '我们已经探索了海洋中已知最深的地方，但那里仍然藏着无数秘密。',
  en: 'We have explored the deepest known places in the ocean, but countless mysteries remain.',
};

/** Draws a printable certificate on a canvas and downloads it as PNG. */
function downloadCertificate(name: string, found: number, total: number, maxDepth: number, lang: 'bi' | 'zh' | 'en') {
  const W = 1600;
  const H = 1130;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const g = cv.getContext('2d')!;
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#3fc6e0');
  bg.addColorStop(0.35, '#0d4a85');
  bg.addColorStop(1, '#030914');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 160; i++) {
    g.fillStyle = `rgba(200,240,255,${Math.random() * 0.5})`;
    g.beginPath();
    g.arc(Math.random() * W, Math.random() * H, Math.random() * 3, 0, Math.PI * 2);
    g.fill();
  }
  g.strokeStyle = '#ffc94a';
  g.lineWidth = 10;
  g.strokeRect(40, 40, W - 80, H - 80);
  g.lineWidth = 2;
  g.strokeRect(62, 62, W - 124, H - 124);
  const font = (w: number, s: number) => `${w} ${s}px ui-rounded, "PingFang SC", "Noto Sans SC", system-ui, sans-serif`;
  g.textAlign = 'center';
  g.fillStyle = '#fff';
  const zh = lang !== 'en';
  const en = lang !== 'zh';
  let y = 200;
  if (zh) {
    g.font = font(900, 88);
    g.fillText('深海探险家证书', W / 2, y);
    y += 70;
  }
  if (en) {
    g.font = font(800, zh ? 46 : 80);
    g.fillText('Ocean Explorer Certificate', W / 2, y);
    y += 60;
  }
  y += 40;
  g.font = font(700, 36);
  g.fillStyle = 'rgba(255,255,255,0.85)';
  g.fillText(zh && en ? '颁发给 · Awarded to' : zh ? '颁发给' : 'Awarded to', W / 2, y);
  y += 110;
  g.font = font(900, 96);
  g.fillStyle = '#ffd36e';
  g.fillText(name || (zh ? '小小探险家' : 'Young Explorer'), W / 2, y);
  y += 100;
  g.font = font(700, 40);
  g.fillStyle = '#fff';
  if (zh) {
    g.fillText(`成功下潜到挑战者深渊（约 ${Math.round(maxDepth).toLocaleString()} 米）`, W / 2, y);
    y += 56;
    g.fillText(`发现了 ${found} / ${total} 种海洋生物`, W / 2, y);
    y += 56;
  }
  if (en) {
    g.font = font(700, zh ? 32 : 40);
    g.fillText(`Dove to Challenger Deep (about ${Math.round(maxDepth).toLocaleString()} m)`, W / 2, y);
    y += 48;
    g.fillText(`Discovered ${found} of ${total} ocean animals`, W / 2, y);
    y += 48;
  }
  g.font = font(600, 28);
  g.fillStyle = 'rgba(255,255,255,0.7)';
  g.fillText(new Date().toLocaleDateString(zh ? 'zh-CN' : 'en-US'), W / 2, H - 120);
  g.fillText('Ocean Explorer | 深海探险家', W / 2, H - 80);
  const a = document.createElement('a');
  a.download = 'ocean-explorer-certificate.png';
  a.href = cv.toDataURL('image/png');
  a.click();
}

export default function Ending() {
  const p = useStore(progressStore);
  const units = useStore(settingsStore, (s) => s.units);
  const lang = useLang();
  const pl = lang === 'en' ? 'en' : 'zh';
  const [name, setName] = useState(p.explorerName);
  const found = Object.keys(p.discovered).length;
  const photos = Object.values(p.discovered).filter((d) => d.photo).length;
  const deepest = useMemo(() => {
    const ids = Object.keys(p.discovered).filter((id) => CREATURE_BY_ID[id]);
    return ids.sort((a, b) => CREATURE_BY_ID[b].displayDepth - CREATURE_BY_ID[a].displayDepth)[0];
  }, [p.discovered]);
  const fav = p.favorites.find((f) => CREATURE_BY_ID[f]);
  const saveName = (v: string) => {
    setName(v);
    progressStore.set((s) => ({ ...s, explorerName: v.slice(0, 40) }));
  };
  const timer = useRef<number>();
  return (
    <Modal title={{ zh: '挑战者深渊', en: 'Challenger Deep' }} onClose={closeSheet} wide className="ending" testid="ending">
      <div className="ending-hero">
        <div className="ending-glow" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} style={{ ['--i' as string]: i }} />
          ))}
        </div>
        <p className="ending-kicker">
          <T v={{ zh: '你到达了地球上已知最深的地方！', en: 'You reached the deepest known place on Earth!' }} />
        </p>
        <strong className="ending-depth">{fmtDepth(10935, units, pl)}</strong>
        <p className="hint center">
          <T v={{ zh: '约数，不同测量结果相差几十米。', en: 'Approximate; measurements differ by tens of metres.' }} />
        </p>
      </div>
      <div className="ending-grid">
        <div className="ending-card">
          <h3>
            <T v={{ zh: '我的探险', en: 'My expedition' }} inline />
          </h3>
          <ul className="summary">
            <li>
              <strong>{found}</strong> <T v={{ zh: `/ ${CREATURES.length} 种动物`, en: `/ ${CREATURES.length} animals found` }} inline />
            </li>
            <li>
              <strong>{photos}</strong> <T v={{ zh: '张照片', en: 'photos' }} inline />
            </li>
            <li>
              <strong>{p.dives || 1}</strong> <T v={{ zh: '次潜水', en: 'dives' }} inline />
            </li>
          </ul>
          {deepest && (
            <div className="summary-animal">
              <CreatureArt spec={CREATURE_BY_ID[deepest].art} />
              <span>
                <T v={{ zh: '发现的最深的动物', en: 'Deepest animal found' }} inline />
                <br />
                <strong>
                  <T v={CREATURE_BY_ID[deepest].name} inline />
                </strong>
              </span>
            </div>
          )}
          {fav && (
            <div className="summary-animal">
              <CreatureArt spec={CREATURE_BY_ID[fav].art} />
              <span>
                <T v={{ zh: '我最喜欢', en: 'My favorite' }} inline />
                <br />
                <strong>
                  <T v={CREATURE_BY_ID[fav].name} inline />
                </strong>
              </span>
            </div>
          )}
        </div>
        <div className="ending-card">
          <h3>
            <T v={{ zh: '珠穆朗玛峰也装得下', en: 'Even Everest would fit' }} inline />
          </h3>
          <svg viewBox="0 0 200 150" className="mini-everest" role="img" aria-label="Everest inside the trench, to scale">
            <rect x="0" y="10" width="200" height="130" fill="#0a2240" />
            <line x1="0" y1="10" x2="200" y2="10" stroke="#9fe7ff" strokeWidth="2" />
            <path d={`M70,140 L100,${140 - (8849 / 10935) * 130} L130,140Z`} fill="#8b8f98" />
            <text x="104" y={140 - (8849 / 10935) * 130 - 4} fontSize="9" fill="#fff">
              {lang === 'en' ? '~2,000 m of water above' : '山顶上还有约2,000米海水'}
            </text>
          </svg>
          <p className="hint">
            <T v={{ zh: '按比例：珠峰约8,849米。', en: 'To scale: Everest is about 8,849 m.' }} />
          </p>
        </div>
        <div className="ending-card">
          <h3>
            <T v={{ zh: '人类的深海探险', en: 'Humans in the deep' }} inline />
          </h3>
          <ul className="timeline">
            <li>
              <b>1960</b> <T v={{ zh: '"的里雅斯特号"：雅克·皮卡德和唐·沃尔什首次到达挑战者深渊。', en: 'Trieste: Jacques Piccard and Don Walsh first reach Challenger Deep.' }} inline />
            </li>
            <li>
              <b>2012</b> <T v={{ zh: '詹姆斯·卡梅隆独自驾驶"深海挑战者号"下潜。', en: 'James Cameron dives solo in Deepsea Challenger.' }} inline />
            </li>
            <li>
              <b>2019</b> <T v={{ zh: '"极限因子号"开始多次往返挑战者深渊。', en: 'Limiting Factor begins repeated dives to Challenger Deep.' }} inline />
            </li>
            <li>
              <b>2020</b> <T v={{ zh: '中国"奋斗者号"下潜到10,909米。', en: "China's Fendouzhe reaches 10,909 m." }} inline />
            </li>
          </ul>
        </div>
      </div>
      <div className="certificate">
        <label>
          <T v={{ zh: '探险家的名字（只保存在这台设备上）', en: "Explorer's name (saved only on this device)" }} />
          <input value={name} maxLength={40} onChange={(e) => saveName(e.target.value)} placeholder={txt({ zh: '写上名字', en: 'Type a name' }, lang)} data-testid="cert-name" />
        </label>
        <button type="button" className="pill-btn primary" onClick={() => downloadCertificate(name, found, CREATURES.length, Math.max(p.maxDepth, 10935), lang)} data-testid="cert-download">
          <Icon name="download" />
          <T v={{ zh: '下载探险家证书', en: 'Download certificate' }} />
        </button>
      </div>
      <blockquote className="closing">
        <T v={CLOSING} />
        <SpeakButton compact id="closing" items={biItems(CLOSING, lang)} label={{ zh: '读给我听', en: 'Read aloud' }} />
      </blockquote>
      <div className="ending-actions">
        <button
          type="button"
          className="pill-btn primary"
          onClick={() => {
            closeSheet();
            recordDive();
            window.clearTimeout(timer.current);
            glideToDepth(0, { reduced: settingsStore.get().reducedMotion, maxMs: 6000 });
          }}
          data-testid="dive-again"
        >
          <Icon name="up" />
          <T v={{ zh: '再潜一次，发现新朋友', en: 'Dive again and find new friends' }} />
        </button>
        <button type="button" className="pill-btn" onClick={() => openSheet({ kind: 'collection' })}>
          <Icon name="star" />
          <T v={{ zh: '我的海洋图鉴', en: 'My Ocean Collection' }} />
        </button>
      </div>
    </Modal>
  );
}
