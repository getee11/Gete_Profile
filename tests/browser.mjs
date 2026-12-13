import { chromium } from "playwright-core";
const browser = await chromium.launch({
  channel: "chrome",
  args: [
    "--enable-unsafe-webgpu",
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
    "--use-webgpu-adapter=swiftshader",
  ],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
p.on("console", (m) => {
  if (["warning", "error"].includes(m.type()))
    console.log(m.text().slice(0, 230));
});
p.on("pageerror", (e) => console.log(e.message));
const base = process.env.BASE || "http://127.0.0.1:4185/";
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.setDefaultTimeout(5000);
await p.goto(base + "?lang=en");
import assert from "node:assert/strict";
const click = (s) => p.locator(s).first().click();
const key = (s) => p.keyboard.press(s);
const jump = async (id) => {
  await p.evaluate(
    (id) => document.getElementById(id).scrollIntoView({ behavior: "instant" }),
    id,
  );
  await p.waitForTimeout(520);
};
await p.waitForTimeout(8500);
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: "review/desktop.png" });
const pressure = () =>
  p
    .locator(".text-pressure-title span")
    .first()
    .evaluate((e) => e.style.fontVariationSettings);
const before = await pressure();
await p.locator(".text-pressure-title span").first().hover();
await p.waitForTimeout(950);
console.log("pressure", before, await pressure());
assert.notEqual(before, await pressure());
console.log(
  "font states",
  await p
    .locator(".text-pressure-title span")
    .evaluateAll((els) => els.map((el) => el.style.fontVariationSettings)),
);
console.log(
  "profile",
  await p.evaluate(async () => {
    const a = [];
    let start = performance.now(),
      prev = start;
    await new Promise((done) => {
      function sample(now) {
        a.push(now - prev);
        prev = now;
        if (now - start > 1800) done();
        else requestAnimationFrame(sample);
      }
      requestAnimationFrame(sample);
    });
    a.sort((a, b) => a - b);
    const c = document.querySelector("canvas");
    return {
      videoTime: document.querySelector(".shards video")?.currentTime,
      canvas: c && [c.width, c.height],
      samples: a.length,
      medianMs: a[a.length >> 1],
      p95Ms: a[Math.floor(a.length * 0.95)],
      fonts: document.fonts.check("540 64px Signature"),
    };
  }),
);
await click("header .index");
await p.waitForTimeout(500);
await click('dialog a[href="#about"]');
await p.waitForTimeout(1300);
console.log(
  "menu link",
  p.url(),
  await p.locator("#about").evaluate((e) => e.getBoundingClientRect().top),
);
await jump("interests");
await click(".s3");
assert.equal(await p.locator(".s3").getAttribute("aria-pressed"), "true");
await jump("entry4");
await p.waitForTimeout(950);
assert.match(
  await p.locator("aside a[aria-current]").getAttribute("aria-label"),
  /PKKMB/,
);
console.log(
  "entry",
  await p
    .locator("#entry4")
    .evaluate((el) => [el.getBoundingClientRect().top, innerHeight, scrollY]),
);
console.log(
  "timeline",
  await p.locator("aside a[aria-current]").getAttribute("aria-label"),
);
await jump("tools");
await click(".kit .filters button");
await key("ArrowRight");
await p.waitForTimeout(500);
assert.ok((await p.locator(".kit ul").innerText()).includes("Laravel"));
await click(".refs button");
await key("ArrowRight");
await key("Escape");
await jump("work");
await click(".showcase button");
await key("ArrowLeft");
await p.waitForTimeout(500);
assert.equal(await p.locator("dialog h2").innerText(), "Nusantara Carbon");
await key("Escape");
await jump("lab");
await p.fill(".typeLab input[type=text]", "GETE");
await p.locator("input[type=range]").first().press("End");
assert.equal(await p.locator("output").innerText(), "GETE");
await click("#lab .filters button:last-child");
for (let i = 0; i < 6; i++) await click(".agent button");
console.log("agent", await p.locator(".agent strong").innerText());
await jump("life");
await click("#life .filters button:nth-child(2)");
await p.waitForTimeout(860);
await click(".gallery button");
await key("ArrowRight");
await p.waitForTimeout(500);
console.log("gallery", await p.locator("dialog figcaption").textContent());
await key("Escape");
await click("header button[lang=id]");
await p.reload();
await p.waitForTimeout(900);
assert.equal(await p.getAttribute("html", "lang"), "id");
await click(".pause");
await p.waitForTimeout(350);
assert.equal(await p.locator(".aero-shards").count(), 0);
await p.setViewportSize({ width: 390, height: 844 });
await jump("contact");
await click("footer a");
await p.waitForTimeout(250);
console.log("top", await p.evaluate(() => scrollY));
await click(".index");
await key("Escape");
await jump("work");
await click(".showcase button");
await p.waitForTimeout(440);
await p.screenshot({ path: "review/mobile-project.png" });
await key("Escape");
console.log("errors", errors);
assert.deepEqual(errors, []);
await browser.close();
