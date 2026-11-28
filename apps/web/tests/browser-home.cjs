/* eslint-disable @typescript-eslint/no-require-imports, no-undef, no-empty */
const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const assert = require("node:assert/strict");
const origin = "http://127.0.0.1:3104";
(async () => {
  const server = spawn("./node_modules/.bin/next", ["start", "--hostname", "127.0.0.1", "-p", "3104"], {
    cwd: process.cwd(), env: { ...process.env, NODE_ENV: "production", APP_ORIGIN: origin }, stdio: "ignore",
  });
  let browser;
  try {
    let ready = false;
    for (let i = 0; i < 60; i++) {
      try { if ((await fetch(origin + "/home")).ok) { ready = true; break; } } catch {}
      await new Promise(r => setTimeout(r, 250));
    }
    assert.ok(ready, "Production app did not start");
    browser = await chromium.launch({ headless: true, executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
    for (const viewport of [{ width: 1440, height: 1000 }, { width: 375, height: 900 }]) {
      const page = await browser.newPage({ viewport, colorScheme: "light" });
      await page.goto(origin + "/home", { waitUntil: "networkidle" });
      await page.getByRole("heading", { name: /Your intent/ }).waitFor();
      const stableLayout = async () => Promise.all([".home-hero-copy", ".home-demo", ".home-demo-verdict.is-matching", ".home-scenario", ".home-demo-caption"].map(selector => page.locator(selector).evaluate(el => { const { x, y, width, height } = el.getBoundingClientRect(); return { x: x + window.scrollX, y: y + window.scrollY, width, height }; })));
      const before = await stableLayout();
      await page.getByRole("button", { name: "Hidden transfer", exact: true }).click();
      await page.getByText("BLOCK · Unexpected extra transfer", { exact: true }).waitFor();
      assert.deepEqual(await stableLayout(), before, "Example toggle moved surrounding text or changed card size");
      await page.getByRole("button", { name: "Matching payment", exact: true }).click();
      await page.getByText("PASS · Payment matches the example intent", { exact: true }).waitFor();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `Homepage overflows at ${viewport.width}px`);
      const controlStyle = () => page.locator(".theme-switch").evaluate(el => {
        const css = getComputedStyle(el);
        return [css.width, css.height, css.borderRadius, css.borderStyle, css.borderWidth, el.querySelector("svg").outerHTML];
      });
      const theme = await page.locator("html").getAttribute("data-theme");
      await page.getByRole("button", { name: /Switch to .* theme/ }).click();
      const selected = await page.locator("html").getAttribute("data-theme");
      assert.notEqual(selected, theme);
      const homepageControl = await controlStyle();
      assert.equal(await page.locator("html").getAttribute("data-theme-transition"), "true");
      for (const label of ["Launch app", "Try SolGuard", "Try the Devnet app", "Open the app and choose Analyze transaction"]) {
        assert.equal(await page.getByRole("link", { name: new RegExp(label) }).getAttribute("href"), "/");
      }
      const launch = page.getByRole("link", { name: "Try SolGuard", exact: true });
      assert.equal(await launch.getAttribute("href"), "/", "CTA must use this deployment's current workspace");
      await launch.click();
      await page.getByRole("button", { name: "Connect wallet", exact: true }).waitFor();
      assert.equal(new URL(page.url()).origin, origin, "CTA left the current deployment");
      assert.equal(new URL(page.url()).pathname, "/");
      await page.getByRole("tab", { name: "Send SOL", exact: true }).waitFor();
      await page.getByRole("tab", { name: "Analyze transaction", exact: true }).waitFor();
      assert.equal(await page.locator("html").getAttribute("data-theme"), selected, "Workspace did not retain homepage theme");
      assert.deepEqual(await controlStyle(), homepageControl, "Workspace and homepage theme controls differ");
      await page.getByRole("button", { name: /Switch to .* theme/ }).click();
      assert.equal(await page.locator("html").getAttribute("data-theme"), theme);
      assert.equal(await page.locator("html").getAttribute("data-theme-transition"), "true");
      await page.goto(origin + "/home", { waitUntil: "networkidle" });
      assert.equal(await page.locator("html").getAttribute("data-theme"), theme, "Homepage did not retain workspace theme");
      await page.goto(origin, { waitUntil: "networkidle" });
      await page.getByRole("button", { name: "Connect wallet", exact: true }).waitFor();
      assert.equal(await page.locator('img[src="/solguard-logo.png"]').count(), 1, "Updated workspace logo missing");
      assert.equal(await page.locator(".home-page").count(), 0, "CTA did not leave the homepage");
      await page.close();
      console.log(`${viewport.width}px: original homepage demo, same-origin updated workspace and shared theme preference passed`);
    }
  } finally { if (browser) await browser.close(); server.kill("SIGTERM"); }
})().catch(error => { console.error(error); process.exitCode = 1; });
