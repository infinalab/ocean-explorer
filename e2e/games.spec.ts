import { test, expect } from '@playwright/test';
import { mockSpeech, open, openMenuTile, shot } from './helpers';

const GAMES = ['find', 'bigger', 'deeper', 'sounds', 'hide', 'feed', 'mystery'];

test.beforeEach(async ({ page }) => {
  await mockSpeech(page);
});

for (const g of GAMES) {
  test(`game ${g}: wrong answer allows retry, right answer celebrates`, async ({ page }, info) => {
    await open(page);
    await openMenuTile(page, 'tile-games');
    await page.getByTestId(`game-tile-${g}`).click();
    const game = page.getByTestId(`game-${g}`);
    await expect(game).toBeVisible();
    if (g === 'sounds') {
      await game.getByTestId('sound-on').click();
      await game.getByTestId('play-sound').click({ force: true });
    }
    const wrong = game.getByTestId('answer-wrong').first();
    await wrong.click({ force: true });
    await expect(game.getByTestId('game-next')).toHaveCount(0);
    await game.getByTestId('answer-right').first().click({ force: true });
    await expect(game.getByTestId('game-next')).toBeVisible();
    await shot(page, `game-${g}`, info.project.name);
    await game.getByTestId('game-next').click();
    await expect(game.getByTestId('answer-right').first()).toBeAttached();
  });
}
