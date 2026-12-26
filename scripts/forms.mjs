import { chromium } from "playwright-core";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 940 },
    deviceScaleFactor: 1.5,
    reducedMotion: "reduce",
  });
  await page.goto("http://127.0.0.1:4173/");
  const canvas = page.locator(".object canvas[data-ready]");
  await canvas.waitFor({ timeout: 8000 });
  for (let i = 0; i < 3; i++) {
    await page.waitForTimeout(450);
    const data = await canvas.evaluate((c) => c.toDataURL("image/webp", 0.94));
    fs.writeFileSync(
      "public/form-" + i + ".webp",
      Buffer.from(data.split(",")[1], "base64"),
    );
    await page.getByLabel("Next shape").click();
  }
  const gallery = await browser.newPage({
    viewport: { width: 1320, height: 850 },
    deviceScaleFactor: 0.36,
  });
  await gallery.goto("http://127.0.0.1:4173/");
  await gallery.waitForTimeout(800);
  await gallery.screenshot({ path: "dist/all.png", fullPage: true });
} finally {
  await browser.close();
}
