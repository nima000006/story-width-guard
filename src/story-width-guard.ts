import { expect, type Locator } from '@playwright/test';

/** Assert the actual inner viewport of a loaded story preview, not the outer shell. */
export async function assertStoryWidth(
  iframe: Locator,
  expectedWidth: number,
  { tolerance = 0, timeout = 2500 }: { tolerance?: number; timeout?: number } = {},
): Promise<number> {
  if (!Number.isInteger(expectedWidth) || expectedWidth <= 0 ||
      !Number.isFinite(tolerance) || tolerance < 0 ||
      !Number.isFinite(timeout) || timeout <= 0) {
    throw new RangeError('Provide a positive width and timeout and non-negative tolerance.');
  }
  let actualWidth = NaN;
  await expect.poll(async () => {
    actualWidth = await iframe.contentFrame().locator('html').evaluate(
      el => el.ownerDocument.defaultView?.innerWidth ?? NaN, undefined, {timeout},
    );
    return Math.abs(actualWidth - expectedWidth);
  }, {timeout, message: `Story iframe must be ${expectedWidth}px wide (tolerance ${tolerance}px)`}
  ).toBeLessThanOrEqual(tolerance);
  return actualWidth;
}
