import React, { lazy, Suspense, useState, useRef, useEffect } from "react";
import { ArrowUpRight, ArrowDown, Menu, Pause, Play } from "lucide-react";
import TextPressure from "./components/TextPressure";
import { profile, chapters, photo } from "./data";
import { Dialog, Magnet, pad } from "./shared";
const AeroShards = lazy(() => import("./components/AeroShards"));
export function Header({ t, lang, setLang, still, toggle }) {
  const [menu, setMenu] = useState(false),
    [active, setActive] = useState(0),
    bar = useRef();
  useEffect(() => {
    const sections = chapters.map((n) => document.getElementById(n));
    const update = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.current.style.transform =
        "scaleX(" + Math.min(1, scrollY / Math.max(1, h)) + ")";
      setActive(
        scrollY >= h - 2
          ? 10
          : Math.max(
              0,
              sections.findLastIndex(
                (s) => s.getBoundingClientRect().top <= innerHeight * 0.37,
              ),
            ),
      );
    };
    const ro = new ResizeObserver(update);
    ro.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
  const link = (i) => (
    <a
      key={i}
      href={"#" + chapters[i]}
      aria-current={i === active ? "location" : undefined}
      onClick={() => setMenu(false)}
    >
      {t.nav[i]}
    </a>
  );
  return (
    <>
      <a className="skip" href="#main">
        {t.ui[0]}
      </a>
      <header>
        <a href="#top" className="brand" aria-label={"GETE. " + t.nav[0]}>
          GETE<span>.</span>
        </a>
        <nav aria-label={t.ui[1]}>{[1, 3, 5, 6, 7, 10].map(link)}</nav>
        <div className="controls">
          <div role="group" aria-label={t.ui[7]}>
            {["en", "id"].map((l) => (
              <button
                key={l}
                lang={l}
                aria-pressed={l === lang}
                onClick={() => setLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className="icon pause"
            aria-label={t.ui[still ? 9 : 8]}
            onClick={toggle}
          >
            {still ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <button
            className="icon index"
            aria-expanded={menu}
            aria-label={t.ui[1] + " " + pad(active + 1) + " · " + t.nav[active]}
            onClick={() => setMenu(true)}
          >
            <span>{pad(active + 1)}</span>
            <Menu />
          </button>
        </div>
        <div className="progress" ref={bar} />
      </header>
      {menu && (
        <Dialog t={t} kind="menu" label={t.ui[1]} close={() => setMenu(false)}>
          <nav>{chapters.map((_, i) => link(i))}</nav>
        </Dialog>
      )}
    </>
  );
}
export function Recording() {
  const ref = useRef();
  useEffect(() => {
    const movie = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) movie.play().catch(() => {});
      else movie.pause();
    });
    observer.observe(movie);
    return () => {
      observer.disconnect();
      movie.pause();
    };
  }, []);
  return (
    <video
      ref={ref}
      loop
      muted
      playsInline
      preload="none"
      poster="/aero.webp"
      src="/aero.webm"
    />
  );
}
export function Hero({ t, still }) {
  const [failed, fail] = useState(false);
  const [small, setSmall] = useState(innerWidth < 760);
  useEffect(() => {
    const q = matchMedia("(max-width:759px)");
    const update = () => setSmall(q.matches);
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  const portrait = (e) => {
    if (still || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect(),
      x = (e.clientX - rect.left) / rect.width,
      y = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty("--dx", 18 * (x - 0.5) + "px");
    e.currentTarget.style.setProperty("--dy", 12 * (y - 0.5) + "px");
  };
  return (
    <section id="top" className="hero" onPointerMove={portrait}>
      <div className="shards" aria-hidden="true">
        {!still &&
          (failed || !navigator.gpu ? (
            <Recording />
          ) : (
            <Suspense fallback={null}>
              <AeroShards
                shardColor="#527BFF"
                accentColor="#A9BEFF"
                placement="right"
                material="glass"
                backgroundColor="#08090D"
                count={small ? 360 : 940}
                shardSize={small ? 1.85 : 1.6}
                spread={1.12}
                speed={0.55}
                markers="none"
                dpr={small ? 1 : 0.95}
                intro={false}
                pulseOnClick={false}
                holdToGather={false}
                onSlow={() => fail(true)}
                onError={(e) => {
                  fail(true);
                  if (import.meta.env.DEV)
                    console.warn("Aero Shards", e.message);
                }}
              />
            </Suspense>
          ))}
      </div>
      <svg width="0" height="0" aria-hidden="true" className="mask">
        <defs>
          <clipPath id="profile" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.002222222 .00125)"
              fillRule="evenodd"
              d="M50 800V686Q48 650 80 642L112 631L120 587L124 580Q129 512 146 472Q157 451 185 450L202 442L201 438Q188 440 188 411L177 390Q168 365 194 350Q208 328 251 337Q279 344 279 357Q292 371 279 380L275 394L277 402L287 407L285 416L279 423L278 441Q285 448 320 461Q353 474 352 520Q354 568 340 622L349 653L346 702L356 743L347 751L350 800ZM173 578L167 617L185 610Z"
            />
          </clipPath>
        </defs>
      </svg>
      <div className="person">
        <div>
          <img
            src={photo(1)}
            fetchPriority="high"
            alt={t.captions[0]}
            width="1800"
            height="3200"
          />
        </div>
      </div>
      <div className="heroCopy">
        <div className="identity">
          <b>{profile.name}</b>
          <span>{t.title}</span>
        </div>
        <h1 lang="en">
          <strong>
            <span>
              QUIET MIND<span className="dot">.</span>
            </span>
          </strong>{" "}
          <em>Limitless curiosity.</em>
        </h1>
        <p>{t.intro}</p>
        <div className="actions">
          <Magnet className="primary" href="#interests">
            {t.cta[0]}
            <ArrowDown />
          </Magnet>
          <Magnet href="#about">
            {t.cta[1]}
            <ArrowUpRight />
          </Magnet>
        </div>
      </div>
      <div className="signature">
        {still ? (
          <div className="quietSignature">LUTHFI</div>
        ) : (
          <TextPressure
            text="LUTHFI"
            fontFamily="Signature"
            fontUrl="/signature.css"
            italic={false}
            textColor="#F0F2F8"
            pressureColor="#A9BEFF"
            idle={small ? "wave" : "none"}
            idleSpeed={0.4}
            radius={0.39}
            smoothing={0.19}
          />
        )}
      </div>
      <a className="scroll" href="#about">
        <ArrowDown size={16} />
        {t.ui[6]}
      </a>
    </section>
  );
}
