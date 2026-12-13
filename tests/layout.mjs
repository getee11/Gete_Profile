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
await p.emulateMedia({ reducedMotion: "reduce" });
const base = process.env.BASE || "http://127.0.0.1:4185/";
await p.goto(base);
await p.waitForSelector("h1");
await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });

for (const width of [1440, 390, 768, 1024, 1920]) {
  await p.setViewportSize({
    width,
    height: width === 390 ? 844 : width === 1920 ? 1080 : 900,
  });
  for (const lang of ["en", "id"]) {
    await p.locator("header button[lang=" + lang + "]").click();
    await p.evaluate(async () => {
      await Promise.all(
        [...document.images].map((im) => {
          im.loading = "eager";
          return im.decode();
        }),
      );
      await document.fonts.ready;
    });
    await p.waitForTimeout(320);
    if (
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)
    )
      throw Error("Horizontal overflow on " + width + " " + lang);
    console.log(
      width,
      lang,
      await p.evaluate(() => {
        const wide = [
          ...document.querySelectorAll("h1,h2,p,button,dt,dd,span,li,label"),
        ].filter(
          (el) =>
            el.getBoundingClientRect().right > innerWidth + 1 ||
            (!el.classList.contains("strip") &&
              el.scrollWidth > el.clientWidth + 3 &&
              el.clientWidth),
        );
        return [
          document.body.scrollWidth,
          document.body.scrollHeight,
          wide.slice(0, 4).map((el) => el.textContent.slice(0, 35)),
          document.querySelector("h1").offsetHeight,
        ];
      }),
    );
    if ((width === 1440 && lang === "en") || (width === 390 && lang === "id")) {
      const { execFileSync } = await import("node:child_process");
      const fs = await import("node:fs");
      const dir = fs.mkdtempSync("/tmp/gete-");
      const total = await p.evaluate(
        () => document.documentElement.scrollHeight,
      );
      const shots = [];
      const tempStyles = await p.addStyleTag({
        content:
          "html{scroll-behavior:auto!important} .track aside{position:static!important}",
      });
      for (let y = 0; y < total; y += 900) {
        const actual = await p.evaluate((y) => {
          document.querySelector("header").style.visibility = y
            ? "hidden"
            : "visible";
          window.scrollTo(0, y);
          return scrollY;
        }, y);
        await p.waitForTimeout(90);
        const target = dir + "/" + y + ".png";
        await p.screenshot({
          path: target,
          clip: {
            x: 0,
            y: y - actual,
            width,
            height: Math.min(total - y, 900),
          },
        });
        shots.push(target);
      }
      execFileSync("magick", [
        ...shots,
        "-append",
        "-quality",
        "87",
        "review/full-" + width + ".jpg",
      ]);
      for (const target of shots) fs.unlinkSync(target);
      fs.rmdirSync(dir);
      await tempStyles.evaluate((el) => el.remove());
      await p.evaluate(() => {
        document.querySelector("header").style.visibility = "";
        window.scrollTo(0, 0);
      });
      console.log(
        "axe",
        await p.evaluate(async () =>
          JSON.stringify(
            (await axe.run()).violations.map((x) => [
              x.id,
              x.nodes.length,
              x.nodes[0].target,
              x.nodes[0].failureSummary,
            ]),
          ).slice(0, 1100),
        ),
      );
    }
    if (lang === "id" && [768, 1024, 390].includes(width))
      await p.screenshot({ path: "review/id-" + width + ".jpg", quality: 88 });
  }
}
await browser.close();
