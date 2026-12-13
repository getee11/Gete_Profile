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
await p.addInitScript(() =>
  Object.defineProperty(navigator, "gpu", { value: undefined }),
);
await p.goto((process.env.BASE || "http://127.0.0.1:4185/") + "?lang=id");
await p.waitForTimeout(2300);
console.log(
  "WebGPU unavailable",
  await p.evaluate(() => {
    const v = document.querySelector("video");
    return [v.currentTime, v.paused, v.videoWidth, v.muted, v.error];
  }),
);
await p.screenshot({ path: "review/fallback.jpg", quality: 86 });
await p.evaluate(() =>
  document.querySelector("#work").scrollIntoView({ behavior: "instant" }),
);
await p.waitForTimeout(900);
console.log(
  "offscreen",
  await p.evaluate(() => document.querySelector("video")?.paused),
);
await p.emulateMedia({ reducedMotion: "reduce" });
await p.waitForTimeout(900);
console.log(
  "reduced",
  await p.locator("video,canvas,.text-pressure-title").count(),
);
await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
await p.setViewportSize({ width: 390, height: 844 });
for (const sel of [".index", ".showcase button", ".gallery button"]) {
  await p.locator(sel).first().click();
  await p.waitForTimeout(500);
  console.log(
    sel,
    await p.evaluate(async () =>
      JSON.stringify(
        (await axe.run()).violations.map((x) => [
          x.id,
          x.nodes.length,
          x.nodes[0].target,
          x.nodes[0].failureSummary,
        ]),
      ).slice(0, 850),
    ),
  );
  if (sel.includes("gallery"))
    await p.screenshot({ path: "review/mobile-gallery.jpg", quality: 88 });
  await p.keyboard.press("Escape");
}
await browser.close();
