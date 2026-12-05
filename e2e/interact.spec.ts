import { test, expect } from '@playwright/test';
import { jump, mockSpeech, open, openCreature, openMenuTile, shot } from './helpers';

test.beforeEach(async ({ page }) => {
  await mockSpeech(page);
});

test('creature panel: behaviour, speech in zh/en, learn more', async ({ page }, info) => {
  await open(page);
  await openCreature(page, 'pufferfish', 93);
  const panel = page.getByTestId('creature-panel');
  await expect(panel).toContainText('河豚');
  await expect(panel).toContainText('Pufferfish');
  await page.getByTestId('behavior-btn').click();
  await page.getByTestId('speak-pufferfish-zh').click();
  await page.getByTestId('speak-pufferfish-en').click();
  const spoken = await page.evaluate(() => (window as unknown as { __spoken: { text: string; lang: string }[] }).__spoken);
  expect(spoken).toContainEqual({ text: '河豚', lang: 'zh-CN' });
  expect(spoken).toContainEqual({ text: 'Pufferfish', lang: 'en-US' });
  await page.getByTestId('learn-more').click();
  await expect(panel).toContainText(/Sources|资料来源/);
  await shot(page, 'panel', info.project.name);
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
});

test('language modes: bilingual, Chinese only, English only', async ({ page }) => {
  await open(page);
  await openCreature(page, 'pufferfish', 93);
  const panel = page.getByTestId('creature-panel');
  await expect(page.locator('html')).toHaveAttribute('data-lang', 'bi');
  await page.keyboard.press('Escape');
  await page.getByTestId('lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-lang', 'zh');
  await page.locator('.creature[data-id="pufferfish"]').dispatchEvent('click');
  await expect(panel.locator('h2, .cp-names').first()).toContainText('河豚');
  await expect(panel.getByText('Pufferfish', { exact: true })).toHaveCount(0);
  await page.keyboard.press('Escape');
  await page.getByTestId('lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-lang', 'en');
  await page.locator('.creature[data-id="pufferfish"]').dispatchEvent('click');
  await expect(panel).toContainText('Pufferfish');
  await expect(panel.getByText('河豚', { exact: true })).toHaveCount(0);
});

test('sonar reveals hidden creatures and flashlight works in the deep', async ({ page }) => {
  await open(page);
  await jump(page, 1500);
  await page.getByTestId('btn-sonar').click();
  await expect(page.locator('.creature.sonar-hit').first()).toBeAttached();
  await page.getByTestId('btn-light').click();
  await expect(page.locator('.darkness.beam')).toBeAttached();
});

test('discoveries persist after reload and show in the collection', async ({ page }) => {
  await open(page);
  await openCreature(page, 'pufferfish', 93);
  await page.keyboard.press('Escape');
  await page.reload();
  await open(page);
  await openMenuTile(page, 'tile-collection');
  await expect(page.getByTestId('collection-count')).toContainText(/(^|\D)1\s*\/\s*121/);
  await page.getByTestId('col-pufferfish').click();
  await expect(page.getByTestId('creature-panel')).toBeVisible();
});

test('photo button photographs animals in view', async ({ page }) => {
  await open(page);
  await jump(page, 93);
  await page.getByTestId('btn-photo').click();
  await expect(page.locator('.camera-flash')).toBeAttached();
});

test('encyclopedia search in English, Chinese and scientific names', async ({ page }) => {
  await open(page);
  await openMenuTile(page, 'tile-encyclopedia');
  const search = page.getByTestId('search');
  await search.fill('anglerfish');
  await expect(page.getByTestId('card-humpback-anglerfish')).toBeVisible();
  await search.fill('蓝鲸');
  await expect(page.getByTestId('card-blue-whale')).toBeVisible();
  await search.fill('Balaenoptera musculus');
  await expect(page.getByTestId('card-blue-whale')).toBeVisible();
  await search.fill('zzzz-no-match');
  await expect(page.locator('[data-testid^="card-"]')).toHaveCount(0);
});

test('science experiences open and are labelled', async ({ page }, info) => {
  await open(page);
  await openMenuTile(page, 'tile-lab');
  await expect(page.locator('.tag.sim').first()).toBeVisible();
  await page.getByTestId('light-slider').fill('200');
  for (const id of ['pressure-lab', 'glow-lab', 'vent', 'whale-fall', 'everest', 'size-compare']) {
    await page.locator('.lab-tabs .chip').nth(['light-lab', 'pressure-lab', 'glow-lab', 'vent', 'whale-fall', 'everest', 'size-compare'].indexOf(id)).click();
    await expect(page.getByTestId(`exp-${id}`)).toBeVisible();
    await expect(page.locator('.tag').first()).toBeVisible();
  }
  await shot(page, 'size-compare', info.project.name);
});

test('settings: units switch to feet', async ({ page }) => {
  await open(page);
  await openMenuTile(page, 'tile-settings');
  await page.getByTestId('units-seg').getByText('英尺 ft').click();
  await page.getByTestId('modal-close').click();
  await jump(page, 100);
  await expect(page.getByTestId('depth-readout')).toContainText(/ft|英尺/);
});

test('real photo with credit, and switching to the illustration', async ({ page }) => {
  await open(page);
  await openCreature(page, 'clownfish', 12);
  await expect(page.getByTestId('cp-photo')).toBeVisible();
  await expect(page.locator('.cp-credit')).toContainText(/CC|Public domain/);
  await page.getByTestId('view-art').click();
  await expect(page.getByTestId('cp-photo')).toHaveCount(0);
  await expect(page.locator('.cp-art .creature-art')).toBeVisible();
});
