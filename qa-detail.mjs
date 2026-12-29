export default async function run(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.waitForTimeout(900);
  await page.locator("#approach").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);

  const boxes = await page.evaluate(() => {
    const section = document.querySelector("#approach");
    const sc = section.getBoundingClientRect();
    const root = document.querySelector("[data-sleepy-state]");
    const rc = root.getBoundingClientRect();
    const lane = section.querySelector("[data-sleepy-lane]");
    const lc = lane.getBoundingClientRect();
    const texts = [...section.querySelectorAll("h2, h3, li p, li > div > p")].map((el) => {
      const r = el.getBoundingClientRect();
      return { tag: el.tagName, text: (el.textContent || "").trim().slice(0, 28), l: Math.round(r.left - sc.left), t: Math.round(r.top - sc.top), r: Math.round(r.right - sc.left), b: Math.round(r.bottom - sc.top) };
    });
    const overlap = texts.some((t) => !(t.r < rc.left - sc.left || t.l > rc.right - sc.left || t.b < rc.top - sc.top || t.t > rc.bottom - sc.top));
    return {
      section: { top: Math.round(sc.top), h: Math.round(sc.height), bottom: Math.round(sc.bottom) },
      lane: { top: Math.round(lc.top - sc.top), h: Math.round(lc.height) },
      root: { l: Math.round(rc.left - sc.left), t: Math.round(rc.top - sc.top), r: Math.round(rc.right - sc.left), b: Math.round(rc.bottom - sc.top), h: Math.round(rc.height) },
      overlapText: overlap,
      texts,
    };
  });

  // Keyboard sign
  const root = page.locator("[data-sleepy-state]");
  await root.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(650);
  const sign = await page.evaluate(() => {
    const el = document.querySelector("[data-sleepy-state]");
    const signEl = el.querySelector(".absolute.z-30");
    const sigRef = el.querySelector('[data-layer="exclamation"]');
    const b = signEl ? signEl.getBoundingClientRect() : null;
    const sc = document.querySelector("#approach").getBoundingClientRect();
    return {
      state: el.getAttribute("data-sleepy-state"),
      text: el.innerText.replace(/\s+/g, " ").trim(),
      box: b ? { l: Math.round(b.left - sc.left), t: Math.round(b.top - sc.top), r: Math.round(b.right - sc.left), b: Math.round(b.bottom - sc.top) } : null,
      exclaim: sigRef ? getComputedStyle(sigRef).opacity : null,
    };
  });
  await page.locator("#approach").screenshot({ path: "qa-sign-section.png" });

  // Annoyed on the third wake in this session
  await page.evaluate(() => sessionStorage.setItem("deephour-sleepyhead-wakes", "2"));
  await page.reload();
  await page.waitForTimeout(1000);
  await page.locator("#approach").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const rbox = await page.locator("[data-sleepy-state]").boundingBox();
  await page.mouse.move(rbox.x + rbox.width / 2, rbox.y + rbox.height / 2);
  await page.waitForTimeout(1000);
  const annoyed = await page.evaluate(() => {
    const el = document.querySelector("[data-sleepy-state]");
    return { state: el.getAttribute("data-sleepy-state"), text: el.innerText.replace(/\s+/g, " ").trim() };
  });
  await page.screenshot({ path: "qa-annoyed.png" });

  // Touch tap (simulated pointer type) on fresh session
  await page.evaluate(() => sessionStorage.removeItem("deephour-sleepyhead-wakes"));
  await page.reload();
  await page.waitForTimeout(1100);
  await page.locator("#approach").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.evaluate(() => {
    const el = document.querySelector("[data-sleepy-state]");
    el.dispatchEvent(new PointerEvent("pointerdown", { pointerType: "touch", bubbles: true }));
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1 }));
  });
  await page.waitForTimeout(350);
  const touchState = await page.locator("[data-sleepy-state]").getAttribute("data-sleepy-state");

  return { errors, boxes, sign, annoyed, touchState };
}
