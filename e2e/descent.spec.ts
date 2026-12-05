import { test, expect } from '@playwright/test';
import { collectErrors, jump, mockSpeech, open, shot } from './helpers';

test.beforeEach(async ({ page }) => {
  await mockSpeech(page);
});

const ZONE_STOPS: [number, RegExp][] = [
  [20, /Sunlight/],
  [600, /Twilight/],
  [2000, /Midnight/],
  [5000, /Abyssal/],
  [8000, /Hadal/],
];

test('descends through every zone with correct readouts and no errors', async ({ page }, info) => {
  const errors = collectErrors(page);
  await open(page);
  await shot(page, 'surface', info.project.name);
  for (const [d, zone] of ZONE_STOPS) {
    await jump(page, d);
    await expect(page.getByTestId('zone-readout')).toHaveText(zone);
    const text = (await page.getByTestId('depth-readout').textContent()) ?? '';
    const shown = Number(text.replace(/[^\d]/g, ''));
    expect(Math.abs(shown - d)).toBeLessThanOrEqual(Math.max(5, d * 0.02));
    await page.waitForTimeout(300);
    await shot(page, `zone-${d}`, info.project.name);
  }
  expect(errors).toEqual([]);
});

test('reaching Challenger Deep opens the ending with certificate and closing message', async ({ page }, info) => {
  await open(page);
  await jump(page, 10935);
  const ending = page.getByTestId('ending');
  await expect(ending).toBeVisible({ timeout: 5000 });
  await expect(ending).toContainText('countless mysteries remain');
  await expect(ending).toContainText('仍然藏着无数秘密');
  await page.getByTestId('cert-name').fill('Mia');
  const download = page.waitForEvent('download');
  await page.getByTestId('cert-download').click();
  expect((await download).suggestedFilename()).toBe('ocean-explorer-certificate.png');
  await shot(page, 'ending', info.project.name);
  await page.getByTestId('dive-again').click();
  await expect(ending).toBeHidden();
});

test('guided tour runs, advances and exits', async ({ page }) => {
  await open(page);
  await page.getByTestId('menu-btn').click();
  await page.getByTestId('tile-guided').click();
  await page.getByTestId('tour-short').click();
  const card = page.getByTestId('guided-card');
  await expect(card).toBeVisible();
  await expect(card).toContainText('1/8');
  await page.getByTestId('guided-next').click();
  await expect(card).toContainText('2/8');
  await page.getByTestId('guided-exit').click();
  await expect(card).toBeHidden();
});

test('reduced motion is respected', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page);
  await expect(page.locator('html')).toHaveClass(/reduced-motion/);
});
