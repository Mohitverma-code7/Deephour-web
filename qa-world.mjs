export default async function run(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("hydrat")) errors.push(m.text());
  });

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: "qa-hero.png" });
  const heroProbe = await page.evaluate(() => {
    const wrap = document.querySelector("[data-flying-mascot] > div");
    const r = wrap.getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top), blades: document.querySelectorAll('[data-layer="propeller-blades"]').length };
  });
  await page.waitForTimeout(2500);
  const heroProbe2 = await page.evaluate(() => {
    const r = document.querySelector("[data-flying-mascot] > div").getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top) };
  });

  await page.locator("#approach").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1800);
  await page.evaluate(() => window.scrollBy(0, 420));
  await page.waitForTimeout(800);
  await page.screenshot({ path: "qa-approach.png" });

  await page.locator("#quiet").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1800);
  await page.screenshot({ path: "qa-quiet.png" });

  await page.locator("#faq").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1800);
  await page.screenshot({ path: "qa-faq.png" });

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(2200);
  await page.screenshot({ path: "qa-footer.png" });

  const layers = await page.evaluate(() =>
    Array.from(document.querySelectorAll("[data-mascot-layer]")).map((el) => {
      const r = el.getBoundingClientRect();
      return {
        id: el.getAttribute("data-mascot-layer"),
        visibleChildren: el.querySelectorAll("svg").length,
        w: Math.round(r.width),
        h: Math.round(r.height),
      };
    }),
  );

  // mobile overflow check
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(1000);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const mobileLayers = await page.evaluate(() =>
    Array.from(document.querySelectorAll("[data-mascot-layer]"))
      .filter((el) => el.getClientRects().length > 0 && el.querySelector("svg"))
      .map((el) => el.getAttribute("data-mascot-layer")),
  );

  // reduced motion
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.waitForTimeout(1500);
  const rmA = await page.evaluate(() => {
    const r = document.querySelector("[data-flying-mascot] > div").getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top) };
  });
  await page.waitForTimeout(1500);
  const rmB = await page.evaluate(() => {
    const r = document.querySelector("[data-flying-mascot] > div").getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top) };
  });

  return { errors, heroProbe, heroProbe2, layers, overflow, mobileLayers, rmSame: rmA.x === rmB.x && rmA.y === rmB.y };
}
