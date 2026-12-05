import { expect, type Page } from '@playwright/test';

/** Records speechSynthesis calls instead of speaking. */
export async function mockSpeech(page: Page) {
  await page.addInitScript(() => {
    const spoken: { text: string; lang: string }[] = [];
    (window as unknown as { __spoken: typeof spoken }).__spoken = spoken;
    class FakeUtterance {
      text: string;
      lang = '';
      voice: unknown = null;
      rate = 1;
      pitch = 1;
      volume = 1;
      onend: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor(t: string) {
        this.text = t;
      }
    }
    const voices = [
      { name: 'Tingting', lang: 'zh-CN' },
      { name: 'Samantha', lang: 'en-US' },
    ];
    const synth = {
      speaking: false,
      getVoices: () => voices,
      addEventListener: () => {},
      cancel: () => {},
      speak: (u: FakeUtterance) => {
        spoken.push({ text: u.text, lang: u.lang });
        setTimeout(() => u.onend?.(), 10);
      },
    };
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: FakeUtterance, configurable: true });
  });
}

export function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  return errors;
}

export async function open(page: Page) {
  await page.goto('/');
  await expect(page.getByTestId('depth-readout')).toBeVisible();
  await page.waitForFunction(() => !!(window as unknown as { __oe?: unknown }).__oe);
}

export async function jump(page: Page, depth: number) {
  await page.evaluate((d) => (window as unknown as { __oe: { jump(d: number): void } }).__oe.jump(d), depth);
  await page.waitForTimeout(400);
}

/** Open the creature panel for an animal, scrolling to it first. */
export async function openCreature(page: Page, id: string, depth: number) {
  await jump(page, depth);
  const el = page.locator(`.creature[data-id="${id}"]`);
  await expect(el).toHaveCount(1);
  await el.dispatchEvent('click');
  await expect(page.getByTestId('creature-panel')).toBeVisible();
}

export async function openMenuTile(page: Page, tile: string) {
  await page.getByTestId('menu-btn').click();
  await page.getByTestId(tile).click();
}

export const shot = (page: Page, name: string, project: string) =>
  page.screenshot({ path: `e2e/screenshots/${project}-${name}.png` });
