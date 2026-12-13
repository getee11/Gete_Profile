import React, {
  useSyncExternalStore,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { calendar, chapters, profile, photo } from "./data";
import { Header, Hero } from "./Opening";
import { About, Interests, Journey, Closing, Life } from "./Story";
import { Toolkit, Project, Lab, Work } from "./Studio";
import { useStory } from "./useStory";
import en from "./locales/en.json";
import id from "./locales/id.json";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/geist-sans/latin-400.css";
import "@fontsource/geist-mono/latin-400.css";
import "./style.css";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const watchReduced = (fn) => {
  reduced.addEventListener("change", fn);
  return () => reduced.removeEventListener("change", fn);
};
const read = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};
let opening = false;
try {
  opening = !location.hash && !sessionStorage.getItem("gete-open");
  sessionStorage.setItem("gete-open", "1");
} catch {}
const initial =
  new URLSearchParams(location.search).get("lang") || read("lang");
function App() {
  const [lang, language] = useState(initial === "id" ? "id" : "en"),
    [project, open] = useState(null);
  const [paused, pause] = useState(read("paused") === "true"),
    prefers = useSyncExternalStore(watchReduced, () => reduced.matches);
  const still = paused || Boolean(prefers);
  const [intro, dismiss] = useState(opening && !still);
  useEffect(() => {
    const timer = setTimeout(() => dismiss(false), 1450);
    return () => clearTimeout(timer);
  }, []);
  const [date, update] = useState(() => calendar());
  const t = lang === "en" ? en : id;
  useStory(still, lang);
  useEffect(() => {
    const timer = setInterval(() => update(calendar()), 60000);
    return () => clearInterval(timer);
  }, []);
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    write("lang", lang);
    document.title = "GETE. — " + profile.name + " · " + t.title;
    for (const [key, value] of Object.entries({
      description: t.intro,
      "og:description": t.intro,
      "og:title": document.title,
      "og:locale": lang === "id" ? "id_ID" : "en_US",
      "og:image": new URL(photo(11), location.origin).href,
    })) {
      document.querySelector(
        "meta[" +
          (key === "description" ? "name" : "property") +
          '="' +
          key +
          '"]',
      ).content = value;
    }
  }, [lang]);
  function setLang(l) {
    if (l === lang) return;
    const anchor = chapters
      .map((c) => document.getElementById(c))
      .findLast((el) => el.getBoundingClientRect().top <= 100);
    const pos = anchor?.getBoundingClientRect().top;
    const url = new URL(location.href);
    url.searchParams.set("lang", l);
    history.replaceState(null, "", url);
    language(l);
    if (anchor)
      requestAnimationFrame(() =>
        window.scrollBy({
          top: anchor.getBoundingClientRect().top - pos,
          behavior: "instant",
        }),
      );
  }
  useEffect(() => {
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <MotionConfig reducedMotion={still ? "always" : "never"}>
      <Header
        {...{ t, lang, setLang, still }}
        toggle={() => {
          pause(!paused);
          write("paused", String(!paused));
        }}
      />
      {intro && !still && (
        <div className="opening" aria-hidden="true">
          <b>
            GETE<span>.</span>
          </b>
        </div>
      )}
      <main id="main">
        <Hero t={t} still={still} />
        <About t={t} age={date.age} />
        <Interests t={t} />
        <Journey t={t} />
        <Toolkit t={t} open={open} />
        <Work t={t} open={open} />
        <Lab t={t} key={lang} />
        <Life t={t} />
        <Closing t={t} year={date.year} />
      </main>
      {project !== null && <Project n={project} set={open} t={t} />}
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
