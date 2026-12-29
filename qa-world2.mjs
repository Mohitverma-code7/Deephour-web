export default async function run(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));

  await page.setViewportSize({ width: 1024, height: 800 });
  await page.waitForTimeout(1500);

  const checkOverlap = () =>
    page.evaluate(() => {
      const probe = (sel, parent) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const p = parent.getBoundingClientRect();
        return { l: Math.round(r.left - p.left), t: Math.round(r.top - p.top), w: Math.round(r.width), h: Math.round(r.height) };
      };
      const faq = document.querySelector("#faq");
      const quiet = document.querySelector("#quiet");
      const h2 = quiet.querySelector("h2").getBoundingClientRect();
      const dreamer = document.querySelector('[data-mascot-layer="dreamer"]').getBoundingClientRect();
      const faqHeading = faq.querySelector("h2").getBoundingClientRect();
      const gardener = document.querySelector('[data-mascot-layer="gardener"]').getBoundingClientRect();
      return {
        dreamer: probe('[data-mascot-layer="dreamer"]', quiet),
        dreamerOverlapsHeading: !(dreamer.right < h2.left || dreamer.left > h2.right || dreamer.bottom < h2.top || dreamer.top > h2.bottom),
        gardener: probe('[data-mascot-layer="gardener"]', faq),
        gardenerOverlapsHeading: !(gardener.right < faqHeading.left || gardener.left > faqHeading.right || gardener.bottom < faqHeading.top || gardener.top > faqHeading.bottom),
      };
    });

  await page.locator("#quiet").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  const overlaps = await checkOverlap();
  await page.screenshot({ path: "qa-1024-quiet.png" });

  // FAQ, wait for the plant to grow (cycle ~18s)
  await page.locator("#faq").scrollIntoViewIfNeeded();
  await page.waitForTimeout(12000);
  await page.screenshot({ path: "qa-faq-grown.png" });

  // traveller motion sample
  const traveller = [];
  for (let i = 0; i < 4; i++) {
    traveller.push(
      await page.evaluate(() => {
        const el = document.querySelector('[data-mascot-layer="traveller"] [role="img"]');
        const r = el.getBoundingClientRect();
        return { x: Math.round(r.left), y: Math.round(r.top) };
      }),
    );
    await page.waitForTimeout(2000);
  }

  const flowerOpacity = await page.evaluate(() => {
    const svg = document.querySelector('[data-mascot-layer="gardener"] svg');
    return svg ? svg.querySelectorAll("ellipse").length : 0;
  });

  return { errors, overlaps, traveller, flowerShapes: flowerOpacity };
}
