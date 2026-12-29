export default async function run(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push("console: " + m.text());
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(1200);
  const approach = page.locator("#approach");
  await approach.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: "qa-char-initial.png" });

  const initial = await page.evaluate(() => {
    const section = document.querySelector("#approach");
    const s = section.getBoundingClientRect();
    const lane = section.querySelector("[data-sleepy-lane]");
    const root = section.querySelector("[data-sleepy-state]");
    const sr = root.getBoundingClientRect();
    return {
      docOverflow: document.documentElement.scrollWidth - window.innerWidth,
      section: { w: Math.round(s.width), h: Math.round(s.height) },
      lane: lane ? { w: Math.round(lane.getBoundingClientRect().width) } : null,
      sleepy: { state: root.getAttribute("data-sleepy-state"), x: Math.round(sr.x), y: Math.round(sr.y), w: Math.round(sr.width), h: Math.round(sr.height) },
      chars: ["sprout", "focus", "moon"].map((name) => {
        const el = document.querySelector(`[data-${name}-state]`);
        if (!el) return { name, missing: true };
        const r = el.getBoundingClientRect();
        return { name, state: el.getAttribute(`data-${name}-state`), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
      }),
    };
  });

  // Sprout
  const sprout = page.locator("[data-sprout-state]");
  await sprout.hover();
  await page.waitForTimeout(500);
  const sproutHover = await sprout.getAttribute("data-sprout-state");
  await page.screenshot({ path: "qa-char-sprout-hover.png" });
  await sprout.click();
  await page.waitForTimeout(650);
  const sproutClick = await sprout.getAttribute("data-sprout-state");
  const sproutChecklist = await page.evaluate(() => {
    const el = document.querySelector("[data-sprout-state]");
    return !!el && el.innerText.includes("today");
  });
  await page.screenshot({ path: "qa-char-sprout-click.png" });

  // Focus
  const focus = page.locator("[data-focus-state]");
  await focus.hover();
  await page.waitForTimeout(500);
  const focusHover = await focus.getAttribute("data-focus-state");
  await page.screenshot({ path: "qa-char-focus-hover.png" });
  await focus.click();
  await page.waitForTimeout(500);
  const focusClick = await focus.getAttribute("data-focus-state");
  const focusText = await page.evaluate(() => {
    const el = document.querySelector("[data-focus-state]");
    return el ? el.innerText : "";
  });
  await page.screenshot({ path: "qa-char-focus-click.png" });

  // Moon
  const moon = page.locator("[data-moon-state]");
  await moon.hover();
  await page.waitForTimeout(500);
  const moonHover = await moon.getAttribute("data-moon-state");
  await page.screenshot({ path: "qa-char-moon-hover.png" });
  await moon.click();
  await page.waitForTimeout(1400);
  const moonClick = await moon.getAttribute("data-moon-state");
  const moonText = await page.evaluate(() => {
    const el = document.querySelector("[data-moon-state]");
    return el ? el.innerText : "";
  });
  await page.screenshot({ path: "qa-char-moon-click.png" });

  // Move pointer away so Sleepyhead hover sequence starts cleanly.
  await page.mouse.move(700, 100);
  await page.waitForTimeout(3700); // let messages/signs and cooldown finish

  // Sleepyhead hover sequence
  const sleepy = page.locator("[data-sleepy-state]");
  const box = await sleepy.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const states = [];
  const reactions = {};
  const t0 = Date.now();
  let lastState = "";
  let shotRun = false;
  let shotPeek = false;
  let shotReturn = false;
  let shotYawn = false;
  while (Date.now() - t0 < 15000) {
    const info = await page.evaluate(() => {
      const root = document.querySelector("[data-sleepy-state]");
      const section = document.querySelector("#approach");
      const sr = root.getBoundingClientRect();
      const sec = section.getBoundingClientRect();
      return {
        state: root.getAttribute("data-sleepy-state"),
        relX: Math.round(sr.left - sec.left),
        relRight: Math.round(sr.right - sec.left),
        secW: Math.round(sec.width),
        opacity: getComputedStyle(root).opacity,
        sprout: document.querySelector("[data-sprout-state]")?.getAttribute("data-sprout-state"),
        focus: document.querySelector("[data-focus-state]")?.getAttribute("data-focus-state"),
        moon: document.querySelector("[data-moon-state]")?.getAttribute("data-moon-state"),
        zzz: !!document.querySelector('[data-sleepy-state] [data-layer="zzz"]'),
        exclaim: document.querySelector('[data-layer="exclamation"]') ? getComputedStyle(document.querySelector('[data-layer="exclamation"]')).opacity : null,
      };
    });
    if (info.state !== lastState) {
      states.push({ t: Date.now() - t0, ...info });
      lastState = info.state;
    }
    if (info.sprout !== "idle" || info.focus !== "idle" || info.moon !== "idle") {
      reactions[info.state] = { sprout: info.sprout, focus: info.focus, moon: info.moon };
    }
    if (info.state === "running" && !shotRun) { shotRun = true; await page.screenshot({ path: "qa-char-sleepy-run.png" }); }
    if (info.state === "peeking" && !shotPeek) { shotPeek = true; await page.screenshot({ path: "qa-char-sleepy-peek.png" }); }
    if (info.state === "returning" && !shotReturn) { shotReturn = true; await page.waitForTimeout(500); await page.screenshot({ path: "qa-char-sleepy-return.png" }); }
    if (info.state === "yawning" && !shotYawn) { shotYawn = true; await page.screenshot({ path: "qa-char-sleepy-yawn.png" }); }
    if (lastState === "sleeping" && Date.now() - t0 > 2000) break;
    await page.waitForTimeout(140);
  }

  // Mouse click shows sign
  await page.mouse.move(700, 100);
  await page.waitForTimeout(1100);
  const box2 = await sleepy.boundingBox();
  await page.mouse.move(box2.x + box2.width / 2, box2.y + box2.height / 2);
  await page.waitForTimeout(60);
  await page.mouse.click(box2.x + box2.width / 2, box2.y + box2.height / 2);
  await page.waitForTimeout(500);
  const signState = await sleepy.getAttribute("data-sleepy-state");
  const signText = await page.evaluate(() => {
    const el = document.querySelector("[data-sleepy-state]");
    return el ? el.innerText : "";
  });
  await page.screenshot({ path: "qa-char-sleepy-sign.png" });

  return {
    errors,
    initial,
    sprout: { hover: sproutHover, click: sproutClick, checklist: sproutChecklist },
    focus: { hover: focusHover, click: focusClick, text: focusText },
    moon: { hover: moonHover, click: moonClick, text: moonText },
    sleepyStates: states.map((s) => ({ t: s.t, state: s.state, relX: s.relX, relRight: s.relRight, secW: s.secW, opacity: s.opacity, zzz: s.zzz, exclaim: s.exclaim })),
    reactions,
    sign: { state: signState, text: signText },
  };
}
