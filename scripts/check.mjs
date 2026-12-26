import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1360, height: 900 },
    deviceScaleFactor: 0.78,
  });
  page.on("pageerror", (err) => {
    console.error(err);
    process.exitCode = 1;
  });
  page.on("console", (m) => {
    if (m.type() === "error") console.error(m.text());
  });
  await page.goto("http://127.0.0.1:4173/");
  await page.waitForTimeout(700);
  await page.screenshot({ path: "dist/desktop.png" });
  if (
    (await page.locator("article").count()) !== 41 ||
    (await page
      .locator(".ms-press")
      .first()
      .evaluate((el) => getComputedStyle(el).boxShadow === "none"))
  )
    throw Error("Missing examples or styles");
  await page.setViewportSize({ width: 390, height: 850 });
  await page.screenshot({ path: "dist/mobile.png" });
  console.log(
    await page.evaluate(() =>
      [...document.querySelectorAll("*")]
        .filter(
          (n) => n.getBoundingClientRect().right > 390 && n.closest("article"),
        )
        .map((n) => n.closest("article").innerText)
        .slice(0, 10),
    ),
  );
  page.setDefaultTimeout(2500);
  await page.locator(".ms-toggle").first().click();
  await page.getByPlaceholder("Search components...").fill("ring");
  await page.getByLabel("View ProgressRing code").click();
  await page.getByText("React · JSX").waitFor();
  await page.keyboard.press("Escape");
  await page.getByPlaceholder("Search components...").fill("");
  await page.getByLabel("List view").click();
  await page.getByRole("button", { name: "Install", exact: true }).click();
  await page.getByText("npm install https://").waitFor();
} finally {
  await browser.close();
}
