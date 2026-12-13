import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUp, ArrowUpRight, Expand, Plus } from "lucide-react";
import { profile, timeline, photo, gallery } from "./data";
import { Title, Copy, pad, Magnet, Dialog, Filters, change } from "./shared";
export function About({ t, age }) {
  const facts = [
    profile.nicknames,
    age + " " + t.facts[7],
    profile.city + ", " + t.facts[8],
    profile.university,
    t.facts[9],
    t.facts[10],
    profile.intake,
  ];
  return (
    <section id="about" className="wrap">
      <div className="split">
        <figure className="bioImage">
          <img loading="lazy" src={photo(2)} alt={t.captions[1]} />
          <figcaption>
            {t.motto[0]}
            <br />
            {t.motto[1]}
          </figcaption>
        </figure>
        <div>
          <Title lines={t.about} />
          <Copy text={t.bio} />
        </div>
      </div>
      <dl>
        {facts.map((value, i) => (
          <div key={i}>
            <dt>{t.facts[i]}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
export function Interests({ t }) {
  const [selected, select] = useState(1);
  return (
    <section className="wrap" id="interests">
      <Title lines={t.curious} />
      <div className="strips">
        {["/aero.webp", photo(7), photo(1), photo(3)].map((src, i) => (
          <button
            key={i}
            aria-pressed={selected === i}
            aria-controls={"reason" + i}
            onClick={() => select(i)}
            className={"strip s" + i}
          >
            <img src={src} alt="" loading="lazy" />
            {i === 2 && <code aria-hidden="true">{"<GETE. />"}</code>}
            {selected === i ? <ArrowDown /> : <Plus />}
            <span>{t.topics[i]}</span>
            <small id={"reason" + i} hidden={selected !== i}>
              {t.reasons[i]}
            </small>
          </button>
        ))}
      </div>
    </section>
  );
}
export function Journey({ t }) {
  const [current, set] = useState(0);
  const years = timeline.map(([date], i) => date || t.dates[i === 1 ? 0 : 1]);
  useEffect(() => {
    const items = [...document.querySelectorAll("#journey article")];
    function update() {
      set(
        Math.max(
          0,
          items.findLastIndex(
            (el) => el.getBoundingClientRect().top < innerHeight * 0.49,
          ),
        ),
      );
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <section className="wrap" id="journey">
      <Title lines={t.journey} />
      <div className="track">
        <aside>
          <motion.div {...change} key={current}>
            {years[current]}
          </motion.div>
          <div>
            {years.map((year, i) => (
              <a
                key={i}
                href={"#entry" + i}
                aria-label={year + " " + t.events[i]}
                aria-current={i === current ? "step" : undefined}
              />
            ))}
          </div>
        </aside>
        <div>
          {timeline.map(([_, ...pics], i) => (
            <article
              key={i}
              id={"entry" + i}
              className={current === i ? "now" : ""}
            >
              <small>{years[i]}</small>
              <h3>{t.events[i]}</h3>
              <p>{t.history[i]}</p>
              {pics.length > 0 && (
                <div className="pair">
                  {pics.map((n) => (
                    <img
                      key={n}
                      src={photo(n)}
                      alt={t.captions[n - 1]}
                      loading="lazy"
                    />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Life({ t }) {
  const [filter, set] = useState(0),
    [index, view] = useState(null);
  const names = ["all", "travel", "coffee", "everyday", "motorcycle", "video"];
  const available = names.filter(
    (key, i) => !i || gallery.some((row) => row[1] === key),
  );
  const photos = gallery
    .filter(([, key]) => !filter || key === available[filter])
    .map(([n]) => n);
  const current = photos[index];
  return (
    <section className="wrap" id="life">
      <div className="split">
        <Title lines={t.life} />
        <div>
          <Copy text={t.outside} />
        </div>
      </div>
      <Filters
        items={available.map((key) => t.filters[names.indexOf(key)])}
        label={t.ui[18]}
        active={filter}
        set={set}
      />
      <div className="gallery" key={filter}>
        {photos.map((n, i) => (
          <button
            key={n}
            onClick={() => view(i)}
            aria-label={t.ui[15] + " · " + t.captions[n - 1]}
          >
            <div>
              <img loading="lazy" src={photo(n)} alt="" />
              <Expand />
            </div>
            <span>{t.captions[n - 1]}</span>
          </button>
        ))}
      </div>
      {index !== null && (
        <Dialog
          t={t}
          kind="lightbox"
          label={t.ui[16]}
          close={() => view(null)}
          step={
            photos.length > 1
              ? (d) => view((index + d + photos.length) % photos.length)
              : null
          }
        >
          <figure aria-live="polite">
            <motion.img key={current} {...change} src={photo(current)} alt="" />
            <figcaption>
              {pad(index + 1)} / {pad(photos.length)}　{t.captions[current - 1]}
            </figcaption>
          </figure>
        </Dialog>
      )}
    </section>
  );
}
export function Closing({ t, year }) {
  return (
    <>
      <section className="wrap split" id="future">
        <figure>
          <div className="blocks" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i}>
                <i />
                <i />
                <i />
              </div>
            ))}
          </div>
          <figcaption>{t.future[3]}</figcaption>
        </figure>
        <div>
          <small>{t.future[0]}</small>
          <Title lines={t.future.slice(1)} />
          <Copy text={t.vision} />
        </div>
      </section>
      <section className="wrap" id="note">
        <small>{t.note[0]}</small>
        <h2>
          {t.note.slice(1, 3).map((s) => (
            <em key={s}>
              {s.split(" ").map((word, i) => (
                <span key={i}>{word} </span>
              ))}
            </em>
          ))}
        </h2>
        <Copy text={t.note.slice(3)} />
      </section>
      <section id="contact" className="wrap">
        <small>{t.contact[0]}</small>
        <Title lines={t.contact.slice(1)} />
        <p>{t.contact[3]}</p>
        <div className="actions">
          <Magnet className="primary" href={profile.github}>
            GitHub <ArrowUpRight />
          </Magnet>
          <Magnet href={profile.instagram}>
            Instagram <ArrowUpRight />
          </Magnet>
        </div>
        <footer>
          <span>
            © {year} {profile.name}. {t.contact[4]}
          </span>
          <a href="#top">
            {t.ui[5]}
            <ArrowUp />
          </a>
        </footer>
      </section>
    </>
  );
}
