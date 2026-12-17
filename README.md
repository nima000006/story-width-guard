# Story Width Guard

A small Playwright helper and real Storybook fixture that check the width the story actually runs at, not the width of the browser window or the selected device label.

The outer Playwright window stays at 1440 px. The story is loaded in an iframe at either 320 px or 1280 px. The same two buttons stack at 320 px and appear side by side at 1280 px. A third test verifies that the Publish button can be visible even when the frame is at the wrong width. In that case the width guard rejects the run.

This is a proof of concept, not a published npm package or a change to Storybook. The test deliberately sets the preview iframe width; it does not reproduce a bug in the official Viewport addon.

## Run locally

Requires Node.js 24 and npm. From the extracted folder:

```powershell
npm ci
npx playwright install chromium
npm run typecheck
npm run build
npm test
```

Tests start Storybook automatically on port 6046. To open the story manually, run `npm run storybook` and choose **Checks / Width Demo / Default**.

To see an intentional failure in PowerShell:

```powershell
$env:WIDTH_GUARD_DEMO = "1"
npm test -- -g "wrong width"
Remove-Item Env:WIDTH_GUARD_DEMO
```

In Bash, the same demo is `WIDTH_GUARD_DEMO=1 npm test -- -g 'wrong width'`. The width check expects 320 px and the story frame runs at 1280 px, so this run should exit nonzero. The normal suite expects and handles that rejection.

## Reuse the guard

Pass a Playwright locator for the iframe after waiting for the actual story content to appear:

```ts
await assertStoryWidth(iframe, 320)
```

The measured value is the story document's `window.innerWidth`, in CSS pixels. It is not the geometry of an individual React component. For container-query behavior, assert the component container's size separately. By default the check requires an exact match; use `{ tolerance: 1 }` only if a 1px difference is acceptable. For a real Storybook manager use its preview iframe locator, not the outer window.

Verification covers Chromium on Linux, not Safari, Firefox, Windows or a physical phone.
