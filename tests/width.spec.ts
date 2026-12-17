import { expect, test, type Page } from '@playwright/test';
import { assertStoryWidth } from '../src/story-width-guard';

async function mountStory(page: Page, width: number) {
  await page.goto('/iframe.html');
  await page.evaluate((actual) => {
    const iframe = document.createElement('iframe');
    iframe.title = 'Story under test';
    iframe.style.cssText = `width:${actual}px;height:220px;border:0`;
    iframe.src = '/iframe.html?id=checks-width-demo--default&viewMode=story';
    document.body.replaceChildren(iframe);
  }, width);
  const iframe = page.locator('iframe[title="Story under test"]');
  const story = iframe.contentFrame();
  await expect(story.getByRole('button', {name:'Save draft'})).toBeVisible();
  return {iframe, story};
}

for (const width of [320, 1280]) {
  test(`checks the rendered story at ${width}px`, async ({page}) => {
    const {iframe, story} = await mountStory(page, width);
    expect(await assertStoryWidth(iframe, width)).toBe(width);
    const first = await story.getByRole('button', {name:'Save draft'}).boundingBox();
    const second = await story.getByRole('button', {name:'Publish'}).boundingBox();
    if (!first || !second) throw new Error('Story action buttons missing');
    if (width === 320) expect(second.y).toBeGreaterThan(first.y);
    else expect(second.y).toBe(first.y);
  });
}

test('a visible button alone passes even when the responsive test runs at the wrong width', async ({page}) => {
  const {iframe, story} = await mountStory(page, 1280);
  await expect(story.getByRole('button', {name:'Publish'})).toBeVisible();
  if (process.env.WIDTH_GUARD_DEMO === '1') {
    await assertStoryWidth(iframe, 320, {timeout: 600});
  } else {
    await expect(assertStoryWidth(iframe, 320, {timeout: 600})).rejects.toThrow('320px');
  }
});
