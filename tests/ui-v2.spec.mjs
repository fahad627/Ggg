import { test, expect } from '@playwright/test';

const production = process.env.BETWEEN_UI_MODE === 'production';
const experiences = [
  { id: 'story', name: 'Our Story', arabic: 'حكايتنا' },
  { id: 'mind', name: 'On Your Mind', arabic: 'على بالك' },
  { id: 'lines', name: 'Between the Lines', arabic: 'بين السطور' },
  { id: 'moments', name: 'First Moments', arabic: 'أول مرة' },
  { id: 'unspoken', name: 'Unspoken', arabic: 'نظرة تكفي' },
  { id: 'sync', name: 'In Sync', arabic: 'نفس الموجة' },
  { id: 'timed', name: 'Your Moment', arabic: 'لحظة لك' },
  { id: 'curtain', name: 'Behind the Curtain', arabic: 'خلف الستار' },
  { id: 'messages', name: 'Just for You', arabic: 'لك وحدك' },
  { id: 'afterhours', name: 'After Hours', arabic: 'آخر السهرة' },
];

async function openApp(page) {
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
  const response=await page.goto('http://127.0.0.1:3100/');
  expect(response.status()).toBe(200);
  try {
    await expect(page.locator('#start-experience')).toBeVisible();
  } catch (error) {
    console.error('Startup diagnostics:',JSON.stringify({errors,main:await page.locator('#main').innerText()}));
    throw error;
  }
  await expect(page.locator('#app')).toHaveAttribute('aria-busy', 'false');
}

async function chooseExperience(page, experience) {
  await page.locator('.scene-pagination').getByRole('button', { name: experience.name, exact: true }).click();
  await expect(page.locator('.scene-copy h1')).toHaveText(experience.name);
}

async function beginExperience(page, experience, options = {}) {
  await page.locator('#nav-settings').click();
  await page.locator('#husband-name').fill('Fahad');
  await page.locator('#wife-name').fill('Sara');
  await page.locator('#relationship-age').selectOption('3');
  await page.locator('#round-count').selectOption(options.rounds ?? '5');
  await page.locator('#session-duration').selectOption('5');
  await page.locator('#save-session-preferences').click();
  await page.locator('#nav-discover').click();
  await chooseExperience(page, experience);
  await page.locator('#start-experience').click();
  await expect(page.locator('#setup-form')).toBeVisible();
  await expect(page.locator('#setup-form input:not(#adult-consent), #setup-form select, #setup-room')).toHaveCount(0);
  await page.locator('#adult-consent').check();
  await page.locator('#begin-game').click();
  await expect(page.locator('#game-page')).toBeVisible();
  await expect(page.locator('.game-heading h1')).toHaveText(experience.name);
}

async function expectHidden(page, expectedPlayer) {
  await expect(page.locator('#visible-prompt')).toHaveCount(0);
  await expect(page.locator('#prompt-text')).toHaveCount(0);
  await expect(page.locator('#answer-text')).toHaveCount(0);
  await expect(page.locator('.option')).toHaveCount(0);
  await expect(page.locator('#reveal-card')).toBeVisible();
  if (expectedPlayer) await expect(page.locator('#reveal-card')).toContainText(expectedPlayer);
}

async function openCard(page) {
  await expectHidden(page);
  await page.locator('#reveal-card').click();
  await expect(page.locator('#visible-prompt')).toBeVisible();
  await expect(page.locator('#prompt-text')).not.toBeEmpty();
}

async function fillPrivateAnswer(page, text, date) {
  await page.locator('#answer-text').fill(text);
  if (date) await page.locator('#memory-date').fill(date);
  await page.locator('#submit-answer').click();
}

async function finishTimer(page) {
  await page.locator('#start-timer').click();
  await expect(page.locator('.timer-ring')).toBeVisible();
  await page.clock.fastForward(181_000);
}

async function finishFirstRound(page, experience, testInfo) {
  if (experience.id === 'curtain') {
    await expect(page.locator('#prompt-text')).toHaveCount(0);
    await expect(page.locator('.door-choice')).toHaveCount(3);
    await page.locator('.door-choice').first().click();
    await expect(page.locator('#prompt-text')).toBeVisible();
  } else {
    await expectHidden(page, 'Fahad');
    await openCard(page);
  }
  await page.screenshot({ path: testInfo.outputPath(`${experience.id}-opened.png`), fullPage: true, animations: 'disabled' });

  if (experience.id === 'mind' || experience.id === 'sync' || experience.id === 'story') {
    const firstChoice = await page.locator('.option').first().innerText();
    await page.locator('.option').first().click();
    await expectHidden(page, 'Sara');
    await expect(page.locator('.answer-result')).toHaveCount(0);
    await page.locator('#reveal-card').click();
    await page.locator('.options-grid').getByRole('button', { name: firstChoice, exact: true }).click();
    await expect(page.locator('.match-title')).toHaveText('A match');
    await expect(page.locator('.answer-result')).toHaveCount(2);
    if (experience.id !== 'story') await expect(page.locator('#game-page')).toContainText('1 / 1');
    await page.locator('#next-round').click();
    if (experience.id === 'story') await page.locator('[data-path=heart]').click();
  } else if (experience.id === 'lines') {
    const first = 'I love our unhurried walks by the sea.';
    const second = 'I feel at home when you listen to me.';
    await fillPrivateAnswer(page, first);
    await expectHidden(page, 'Sara');
    await expect(page.locator('#main')).not.toContainText(first);
    await page.locator('#reveal-card').click();
    await expect(page.locator('#answer-text')).toHaveValue('');
    await fillPrivateAnswer(page, second);
    await expect(page.locator('.result-comparison')).toContainText(first);
    await expect(page.locator('.result-comparison')).toContainText(second);
    await page.locator('#next-round').click();
    await expect(page.locator('#main')).not.toContainText(first);
  } else if (experience.id === 'moments') {
    await fillPrivateAnswer(page, 'Our first coffee together', '2020-05-01');
    await expectHidden(page, 'Sara');
    await expect(page.locator('#main')).not.toContainText('Our first coffee together');
    await page.locator('#reveal-card').click();
    await fillPrivateAnswer(page, 'That picnic by the sea', '2018-03-01');
    await expect(page.locator('.timeline-item')).toHaveCount(2);
    await expect(page.locator('.timeline-item').first()).toContainText('Our first coffee together');
    await expect(page.locator('.timeline-items')).not.toContainText('2020-05-01');
    await page.locator('.timeline-item').first().getByRole('button', { name: 'Move memory later', exact: true }).click();
    await expect(page.locator('.timeline-item').first()).toContainText('That picnic by the sea');
    await page.getByRole('button', { name: 'Check the order', exact: true }).click();
    await expect(page.locator('.match-title')).toHaveText('A match');
    await expect(page.locator('.result-comparison')).toContainText('2018-03-01');
    await page.locator('#next-round').click();
  } else if (experience.id === 'unspoken') {
    const clue = await page.locator('#prompt-text').innerText();
    await page.locator('#start-timer').click();
    await expect(page.locator('#prompt-text')).toHaveCount(0);
    await expect(page.locator('#main')).not.toContainText(clue);
    await expect(page.locator('.timer-ring')).toBeVisible();
    await page.clock.fastForward(181_000);
    await page.getByRole('button', { name: 'We got it', exact: true }).click();
    await page.locator('#next-round').click();
  } else if (experience.id === 'timed') {
    await expect(page.locator('.timer-ring')).toHaveCount(0);
    await expect(page.locator('#done-card')).toHaveCount(0);
    await finishTimer(page);
    await expect(page.locator('#done-card')).toBeEnabled();
    await page.locator('#done-card').click();
  } else if (experience.id === 'messages') {
    const first = 'Your kindness made my whole day brighter.';
    const second = 'I would love to plan a quiet evening for us.';
    await fillPrivateAnswer(page, first);
    await expectHidden(page, 'Sara');
    await expect(page.locator('#main')).not.toContainText(first);
    await page.locator('#reveal-card').click();
    await fillPrivateAnswer(page, second);
    await expect(page.locator('#main')).not.toContainText(first);
    await expect(page.locator('#main')).not.toContainText(second);
    await page.getByRole('button', { name: 'Now', exact: true }).click();
    await page.clock.fastForward(15_000);
    await page.getByRole('button', { name: 'Agree to this time', exact: true }).click();
    await expect(page.locator('#reveal-messages')).toBeEnabled();
    await page.locator('#reveal-messages').click();
    await expect(page.locator('.result-comparison')).toContainText(first);
    await expect(page.locator('.result-comparison')).toContainText(second);
    await page.locator('#next-round').click();
    await expect(page.locator('#main')).not.toContainText(first);
    await expect(page.locator('#main')).not.toContainText(second);
  } else {
    const agree = page.getByRole('button', { name: 'Comfortable, I agree', exact: true });
    if (await agree.isVisible()) {
      await agree.click();
      await expectHidden(page, 'Sara');
      await page.locator('#reveal-card').click();
      await agree.click();
    }
    if (!(await page.locator('#done-card').isVisible())) await finishTimer(page);
    await page.locator('#done-card').click();
  }
  await expect(page.locator('.round-label')).toHaveText('2 / 5');
  await expect(page.locator('#visible-prompt')).toHaveCount(0);
}

test.describe('development review experience', () => {
  test.skip(production, 'These flows require the explicitly labeled development review build.');

  for (const experience of experiences) {
    test(`${experience.name} plays its mechanic, hides handoffs, and completes a five-round session`, async ({ page }, testInfo) => {
      const pageErrors = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      await page.clock.install();
      await openApp(page);
      await expect(page.locator('#review-banner')).toBeVisible();
      await beginExperience(page, experience);
      await finishFirstRound(page, experience, testInfo);
      for (let round = 2; round <= 5; round++) {
        await expect(page.locator('.round-label')).toHaveText(`${round} / 5`);
        await page.locator('#skip-card').click();
      }
      await expect(page.locator('.completion')).toBeVisible();
      await expect(page.locator('.score-number')).toHaveText('1');
      await expect(page.locator('#prompt-text')).toHaveCount(0);
      await expect(page.locator('#skip-card')).toHaveCount(0);
      expect(pageErrors).toEqual([]);
    });
  }

  test('a saved private draft resumes after reload without being shown to the next player', async ({ page }) => {
    await openApp(page);
    await beginExperience(page, experiences.find(experience => experience.id === 'lines'));
    await openCard(page);
    const privateAnswer = 'I feel close to you when we talk without rushing.';
    await fillPrivateAnswer(page, privateAnswer);
    await expectHidden(page, 'Sara');
    await page.getByRole('button', { name: 'End session', exact: true }).click();
    await page.locator('#modal').getByRole('button', { name: 'Save for later', exact: true }).click();
    await expect(page.locator('.session-row')).toContainText('Between the Lines');
    await page.reload();
    await expect(page.locator('#start-experience')).toBeVisible();
    await page.locator('#nav-experiences').click();
    await page.locator('.session-row').filter({ hasText: 'Between the Lines' }).getByRole('button', { name: 'Pick up where we left off', exact: true }).click();
    await expectHidden(page, 'Sara');
    await expect(page.locator('#main')).not.toContainText(privateAnswer);
    await page.locator('#reveal-card').click();
    await fillPrivateAnswer(page, 'I love our shared plans.');
    await expect(page.locator('.result-comparison')).toContainText(privateAnswer);
  });

  test('Arabic, light appearance, and reduced motion are reachable through Settings', async ({ page }) => {
    await openApp(page);
    await page.locator('#nav-settings').click();
    await page.getByLabel('Appearance', { exact: true }).selectOption('light');
    await expect(page.locator('body')).toHaveClass(/light-mode/);
    await page.getByLabel('Reduce motion', { exact: true }).check();
    await expect(page.locator('html')).toHaveAttribute('data-reduce-motion', 'true');
    await page.getByLabel('Language', { exact: true }).selectOption('ar');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('#nav-discover')).toHaveText('اكتشف');
    await page.locator('#nav-discover').click();
    await expect(page.locator('.scene-copy h1')).toHaveText('حكايتنا');
    await page.locator('#language').click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('.scene-copy h1')).toHaveText('Our Story');
    await expect(page.locator('body')).toHaveClass(/light-mode/);
  });

  for (const viewport of [
    { name: 'small-phone', width: 320, height: 700, locale: 'ar-SA' },
    { name: 'iphone', width: 390, height: 844, locale: 'ar-SA' },
    { name: 'large-phone', width: 430, height: 932, locale: 'en-US' },
    { name: 'desktop', width: 1280, height: 900, locale: 'en-US' },
  ]) {
    test(`responsive scene produces a real ${viewport.name} screenshot`, async ({ browser }, testInfo) => {
      const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, locale: viewport.locale, colorScheme: viewport.name === 'large-phone' ? 'light' : 'dark', reducedMotion: 'reduce', serviceWorkers: 'block' });
      const page = await context.newPage();
      try {
        await openApp(page);
        await expect(page.locator('#world')).toBeVisible();
        if (testInfo.project.name === 'chromium') await expect(page.locator('#world')).toHaveAttribute('data-renderer', 'webgl');
        await expect(page.locator('#start-experience')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        await page.screenshot({ path: testInfo.outputPath(`${viewport.name}-discover.png`), fullPage: true, animations: 'disabled' });
        await page.locator('#start-experience').click();
        await expect(page.locator('#setup-form')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        await page.screenshot({ path: testInfo.outputPath(`${viewport.name}-setup.png`), fullPage: true, animations: 'disabled' });
      } finally {
        await context.close();
      }
    });
  }

  test('the original ambient score stays off until chosen and can be paused', async ({ page }) => {
    await openApp(page);
    await expect(page.locator('#ambient-audio')).toHaveJSProperty('paused', true);
    await page.locator('#nav-settings').click();
    await page.getByLabel('Ambient music', { exact: true }).check();
    await expect(page.locator('#ambient-audio')).toHaveJSProperty('paused', false);
    await expect(page.locator('#ambient-audio')).toHaveJSProperty('loop', true);
    await page.getByLabel('Ambient music', { exact: true }).uncheck();
    await expect(page.locator('#ambient-audio')).toHaveJSProperty('paused', true);
  });

  test('quick start exposes no two-phone entry or setup fields', async ({ page }) => {
    await openApp(page);
    await page.locator('#start-experience').click();
    await expect(page.locator('#setup-form input')).toHaveCount(1);
    await expect(page.locator('#setup-form select, #setup-room')).toHaveCount(0);
    await page.locator('#begin-game').click();
    await expect(page.locator('#setup-form')).toBeVisible();
    await page.locator('#adult-consent').check();
    await page.locator('#begin-game').click();
    await expect(page.locator('#game-page')).toBeVisible();
    await page.locator('#nav-settings').click();
    await expect(page.locator('#session-preferences')).toBeVisible();
    await expect(page.locator('#room-endpoint, #setup-room')).toHaveCount(0);
  });

  test('cached local play remains usable when the browser goes offline', async ({ browser, browserName }) => {
    test.skip(browserName !== 'chromium', 'Offline browser emulation is verified in Chromium; WebKit runs the interactive flows.');
    const context = await browser.newContext({ locale: 'en-US', serviceWorkers: 'allow' });
    const page = await context.newPage();
    try {
      await openApp(page);
      await page.evaluate(() => navigator.serviceWorker.ready);
      await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
      await context.setOffline(true);
      await page.reload();
      await expect(page.locator('#start-experience')).toBeVisible();
      await beginExperience(page, experiences.find(experience => experience.id === 'mind'));
      await openCard(page);
      await expect(page.locator('.option')).toHaveCount(3);
    } finally {
      await context.close();
    }
  });
});

test.describe('production freemium boundaries', () => {
  test.skip(!production, 'Run after a production build with BETWEEN_UI_MODE=production.');

  test('free games launch and the paid edition has no simulated purchase', async ({ page }) => {
    await openApp(page);
    await expect(page.locator('#review-banner')).toBeHidden();
    await chooseExperience(page, experiences.find(experience => experience.id === 'lines'));
    await page.locator('#start-experience').click();
    await expect(page.locator('#setup-form')).toHaveCount(0);
    await expect(page.locator('#modal')).toContainText('Purchases and restoration are handled inside the iPhone app through Apple.');
    await expect(page.locator('#modal')).not.toContainText('Purchased successfully');
    await page.locator('#modal').getByRole('button', { name: 'Close', exact: true }).click();
    await beginExperience(page, experiences.find(experience => experience.id === 'mind'));
    await openCard(page);
    await expect(page.locator('.option')).toHaveCount(3);
  });

  test('the free story preview never unlocks later islands', async ({ page }) => {
    await openApp(page);
    await beginExperience(page, experiences.find(experience => experience.id === 'story'));
    for (let round = 1; round <= 5; round++) {
      await expect(page.locator('.island-node.active')).toHaveText(/The beginning/);
      await expect(page.locator('.island-node.locked')).toHaveCount(4);
      await page.locator('#skip-card').click();
    }
    await expect(page.locator('.completion')).toBeVisible();
  });
});
