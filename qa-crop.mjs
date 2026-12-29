export default async function run(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.waitForTimeout(800);
  const section = page.locator("#approach");
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await section.screenshot({ path: "qa-section-initial.png" });

  // Hover Sleepyhead and capture waking, running, hiding, peeking, returning, yawning
  const sleepy = page.locator("[data-sleepy-state]");
  const box = await sleepy.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const states = [];
  const reactions = {};
  const shots = {};
  const t0 = Date.now();
  let last = "";
  while (Date.now() - t0 < 15000) {
    const info = await page.evaluate(() => {
      const root = document.querySelector("[data-sleepy-state]");
      const sec = document.querySelector("#approach");
      const sr = root.getBoundingClientRect();
      const sc = sec.getBoundingClientRect();
      return {
        state: root.getAttribute("data-sleepy-state"),
        relX: Math.round(sr.left - sc.left),
        relRight: Math.round(sr.right - sc.left),
        secW: Math.round(sc.width),
        opacity: getComputedStyle(root).opacity,
        sprout: document.querySelector("[data-sprout-state]")?.getAttribute("data-sprout-state"),
        focus: document.querySelector("[data-focus-state]")?.getAttribute("data-focus-state"),
        moon: document.querySelector("[data-moon-state]")?.getAttribute("data-moon-state"),
        zzz: !!document.querySelector('[data-sleepy-state] [data-layer="zzz"]'),
        bubble: document.querySelector('[data-sleepy-state]')?.innerText.replace(/\s+/g, " ").trim(),
      };
    });
    if (info.state !== last) {
      states.push({ t: Date.now() - t0, ...info });
      last = info.state;
    }
    if (info.sprout !== "idle" || info.focus !== "idle" || info.moon !== "idle") {
      reactions[info.state] = { sprout: info.sprout, focus: info.focus, moon: info.moon };
    }
    if (!shots.waking && info.state === "waking") {
      shots.waking = true;
      await page.waitForTimeout(120);
      await page.screenshot({ path: "qa-sleepy-wake.png" });
    }
    if (!shots.running && info.state === "running") {
      shots.running = true;
      await page.waitForTimeout(600);
      await page.screenshot({ path: "qa-sleepy-run.png" });
    }
    if (!shots.peeking && info.state === "peeking") {
      shots.peeking = true;
      await page.waitForTimeout(300);
      await page.screenshot({ path: "qa-sleepy-peek.png" });
    }
    if (!shots.returning && info.state === "returning") {
      shots.returning = true;
      await page.waitForTimeout(500);
      await page.screenshot({ path: "qa-sleepy-return.png" });
    }
    if (!shots.yawning && info.state === "yawning") {
      shots.yawning = true;
      await page.waitForTimeout(200);
      await page.screenshot({ path: "qa-sleepy-yawn.png" });
    }
    if (last === "sleeping" && Date.now() - t0 > 2500) break;
    await page.waitForTimeout(120);
  }
  return { errors, states, reactions, shots };
}
