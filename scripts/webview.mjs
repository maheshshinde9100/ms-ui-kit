import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 520, height: 810 } });
  page.setDefaultTimeout(3500);
  page.on("pageerror", (err) => {
    console.error(err);
    process.exitCode = 1;
  });
  await page.addInitScript(() => {
    window.acquireVsCodeApi = () => ({
      postMessage: (m) => {
        window.message = m;
      },
    });
  });
  const file = readFileSync("vscode_extension/extension.js", "utf8");
  const html = file
    .match(/<!doctype html>[\s\S]*?<\/html>/)[0]
    .replaceAll("${view.cspSource}", "'self'")
    .replace(/\$\{asset\(['"]([^'"]+)['"]\)\}/g, "$1");
  await page.route("http://gallery.local/**", (route) => {
    const name = new URL(route.request().url()).pathname.slice(1);
    if (!name) return route.fulfill({ body: html, contentType: "text/html" });
    if (!/^[\w.-]+$/.test(name) || name === "favicon.ico") return route.abort();
    return route.fulfill({ path: "vscode_extension/media/" + name });
  });
  await page.goto("http://gallery.local");
  await page.locator(".ms-press").first().waitFor();
  await page.screenshot({ path: "dist/webview.png" });
  assert.equal(await page.locator("article").count(), 41);
  await page.getByText("Insert", { exact: true }).first().click();
  assert.deepEqual(await page.evaluate(() => window.message), {
    type: "insert",
    name: "DepthButton",
  });
  console.log("Webview rendered with CSP and sent the expected insert message");
} finally {
  await browser.close();
}
