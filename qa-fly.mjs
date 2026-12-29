export default async function run(page) {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.waitForTimeout(1800);

  const probe = () =>
    page.evaluate(() => {
      const hero = document.querySelector("#top").getBoundingClientRect();
      const copy = document.querySelector("#top .container-page > div")?.getBoundingClientRect();
      const wrap = document.querySelector("[data-flying-mascot] > div");
      const r = wrap.getBoundingClientRect();
      return {
        hero: { l: Math.round(hero.left), t: Math.round(hero.top), w: Math.round(hero.width), h: Math.round(hero.height) },
        mascot: { l: Math.round(r.left), t: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) },
        overlapCopy: copy ? !(r.right < copy.left || r.left > copy.right || r.bottom < copy.top || r.top > copy.bottom) : null,
        blades: document.querySelectorAll('[data-layer="propeller-blades"]').length,
      };
    });

  const samples = [];
  for (let i = 0; i < 10; i++) {
    samples.push(await probe());
    await page.waitForTimeout(2000);
    if (i === 0) await page.screenshot({ path: "qa-fly-1.png" });
    if (i === 2) await page.screenshot({ path: "qa-fly-2.png" });
    if (i === 4) await page.screenshot({ path: "qa-fly-3.png" });
  }

  // hover the mascot
  const box = await page.locator("[data-flying-mascot] [role='img']").boundingBox();
  if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(600);
    await page.screenshot({ path: "qa-fly-hover.png" });
  }

  // reduced motion
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.waitForTimeout(1200);
  const rmA = await probe();
  await page.waitForTimeout(1500);
  const rmB = await probe();
  await page.screenshot({ path: "qa-fly-reduced.png" });

  // mobile
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:3000/");
  await page.waitForTimeout(1600);
  const mobSamples = [];
  for (let i = 0; i < 4; i++) {
    mobSamples.push(await probe());
    await page.waitForTimeout(1500);
  }
  await page.screenshot({ path: "qa-fly-mobile.png" });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

  return {
    samples: samples.map((s) => s.mascot),
    overlapAny: samples.some((s) => s.overlapCopy),
    hero: samples[0].hero,
    blades: samples[0].blades,
    rmSame: Math.abs(rmA.mascot.l - rmB.mascot.l) < 2 && Math.abs(rmA.mascot.t - rmB.mascot.t) < 2,
    mobile: mobSamples.map((s) => s.mascot),
    overflow,
  };
}
