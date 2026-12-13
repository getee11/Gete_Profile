import React, { useLayoutEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight, ChevronRight } from "lucide-react";
import { tools, projects, profile, photo } from "./data";
import logos from "./marks.json";
import { Title, Copy, pad, Dialog, Filters, change } from "./shared";
export function Toolkit({ t, open }) {
  const [cat, set] = useState(0);
  return (
    <section className="wrap" id="tools">
      <Title lines={t.toolkit} />
      <div className="kit">
        <Filters items={t.categories} active={cat} set={set} label={t.ui[19]} />
        <motion.div {...change} key={cat}>
          <p>{t.uses[cat]}</p>
          <ul>
            {tools[cat].map((name) => (
              <li key={name}>
                {logos[name] && (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href={"/marks.svg#" + logos[name]} />
                  </svg>
                )}
                {name}
              </li>
            ))}
          </ul>
          <div className="refs">
            {projects.map(
              (pr, i) =>
                pr.stack.some((x) => tools[cat].includes(x)) && (
                  <button key={i} onClick={() => open(i)}>
                    {pr.name}
                    <ArrowUpRight size={15} />
                  </button>
                ),
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
export function Diagram({ n, t }) {
  const paths = [
    "M55 285 Q155 245 175 202 T300 187 T450 101 L520 50",
    "M107 255 C30 135 362 256 256 147 S373 33 450 90",
    "M63 170H178Q213 170 213 125V92H356V236H480",
    "M90 78H490V264H90ZM90 130H490M223 130V264M356 130V264",
    "M280 35L437 117V221L280 304L123 221V117ZM123 117L280 198L437 117M280 198V304",
  ];
  return (
    <figure className={"diagram d" + n}>
      <svg viewBox="0 0 560 340" fill="none" aria-hidden="true">
        {n === 0 &&
          [60, 95, 138, 103, 148, 179, 203, 172, 250].map((h, i) => (
            <rect
              key={i}
              x={55 + i * 54}
              y={300 - h}
              width="36"
              height={h}
              fill="currentColor"
              opacity=".25"
            />
          ))}
        {n === 1 &&
          [0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={"M" + i * 142 + " 0l-120 360m-100 -" + i * 90 + "l780 -220"}
              stroke="currentColor"
              opacity=".3"
              strokeWidth="12"
            />
          ))}
        {n === 2 &&
          [
            [63, 170],
            [213, 92],
            [356, 236],
            [480, 236],
          ].map(([x, y]) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="44"
              stroke="currentColor"
              strokeWidth="18"
              opacity=".45"
            />
          ))}
        {n === 3 && (
          <path d="M224 131H355V263H224Z" fill="currentColor" opacity=".65" />
        )}
        {Array.from({ length: n === 4 ? 9 : 1 }, (_, i) => (
          <path
            key={i}
            d={paths[n]}
            transform={"translate(" + -i * 14 + "," + -i * 4 + ")"}
            stroke="currentColor"
            strokeWidth={n === 4 ? 2 : 5}
            opacity={1 - i * 0.105}
          />
        ))}
      </svg>
      <figcaption>
        {t.ui[14]} · {pad(n + 1)}
      </figcaption>
    </figure>
  );
}
export function Work({ t, open }) {
  const [selected, set] = useState(0);
  return (
    <section id="work" className="wrap">
      <div className="split">
        <Title lines={t.work} />
        <p>{t.workIntro}</p>
      </div>
      <div className="showcase">
        <div>
          {projects.map((pr, i) => (
            <button
              key={i}
              onMouseEnter={() => set(i)}
              onFocus={() => set(i)}
              onClick={() => {
                set(i);
                open(i);
              }}
              className={selected === i ? "chosen" : ""}
            >
              <small>{t.context[i]}</small>
              <span>{pr.name}</span>
              <ArrowUpRight />
            </button>
          ))}
        </div>
        <motion.div {...change} key={selected}>
          <Diagram t={t} n={selected} />
          <p>{t.purpose[selected]}</p>
          <button className="action" onClick={() => open(selected)}>
            {t.ui[10]}
            <ChevronRight />
          </button>
        </motion.div>
      </div>
      <a className="action" href={profile.github + "?tab=repositories"}>
        {t.ui[11]} <ArrowUpRight />
      </a>
    </section>
  );
}
export function Project({ n, set, t }) {
  useLayoutEffect(() => {
    document.querySelector("dialog.case")?.scrollTo(0, 0);
  }, [n]);
  const pr = projects[n];
  return (
    <Dialog
      kind="case"
      label={t.ui[17]}
      close={() => set(null)}
      step={(d) => set((n + d + projects.length) % projects.length)}
      t={t}
    >
      <motion.div {...change} key={n} aria-live="polite">
        <small>{t.context[n]}</small>
        <h2>{pr.name}</h2>
        <Diagram n={n} t={t} />
        <p>{t.purpose[n]}</p>
        <p>{t.detail[n]}</p>
        <small>{pr.stack.join(" · ")}</small>
        <div className="actions">
          <a className="action primary" href={pr.url}>
            {t.ui[12]}
            <ArrowUpRight />
          </a>
          <a className="action" href={pr.source}>
            {t.ui[13]}
            <ArrowUpRight />
          </a>
        </div>
      </motion.div>
    </Dialog>
  );
}
export function TypeLab({ t }) {
  const [word, setWord] = useState(t.labUI[16]),
    [weight, w] = useState(650),
    [width, b] = useState(90);
  return (
    <div className="typeLab">
      <output
        style={{
          fontVariationSettings: "'wght' " + weight + ", 'wdth' " + width,
          fontSize:
            Math.min(24, 90 / Math.max(1, (word || t.labUI[16]).length)) +
            "cqw",
        }}
      >
        {word || t.labUI[16]}
      </output>
      <label>
        {t.labUI[3]}
        <input
          type="text"
          maxLength={16}
          value={word}
          onChange={(e) => setWord(e.target.value)}
        />
      </label>
      {[
        [weight, w, 100, 1000],
        [width, b, 25, 151],
      ].map(([v, set, min, max], i) => (
        <label key={i}>
          {t.labUI[i + 4]} · {v}
          <input
            type="range"
            value={v}
            min={min}
            max={max}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
      ))}
      <button
        onClick={() => {
          w(650);
          b(90);
          setWord(t.labUI[16]);
        }}
      >
        {t.labUI[6]}
      </button>
    </div>
  );
}
export function Agent({ t }) {
  const [step, next] = useState(0),
    [draft, revise] = useState(0);
  return (
    <div className="agent">
      <img loading="lazy" src={photo(11)} alt={t.captions[10]} />
      <div>
        <ol>
          {t.labUI.slice(11, 16).map((s, i) => (
            <li key={i} aria-current={step === i ? "step" : undefined}>
              {s}
            </li>
          ))}
        </ol>
        <div aria-live="polite">
          <p>{step === 2 ? t.labUI[13] : t.steps[step]}</p>
          {step >= 2 && <strong>{t.drafts[draft]}</strong>}
        </div>
        {step < 3 && (
          <button onClick={() => next(step + 1)}>
            {t.labUI[step ? 8 : 7]} <ArrowRight />
          </button>
        )}
        {step === 3 && (
          <>
            {draft < 2 && (
              <button
                onClick={() => {
                  revise(draft + 1);
                  next(2);
                }}
              >
                {t.labUI[9]}
              </button>
            )}
            <button onClick={() => next(4)}>{t.labUI[10]}</button>
          </>
        )}
        <button
          onClick={() => {
            next(0);
            revise(0);
          }}
        >
          {t.labUI[6]}
        </button>
      </div>
    </div>
  );
}
export function Lab({ t }) {
  const [lab, set] = useState(0);
  return (
    <section className="wrap" id="lab">
      <div className="split">
        <div>
          <small>{t.lab[0]}</small>
          <Title lines={t.lab.slice(1)} />
        </div>
        <div>
          <Copy text={t.ai} />
        </div>
      </div>
      <p>{t.labUI[0]}</p>
      <Filters
        items={t.labUI.slice(1, 3)}
        label={t.lab[0]}
        active={lab}
        set={set}
      />
      <motion.div {...change} className="experiment" key={lab}>
        {lab ? <Agent t={t} /> : <TypeLab t={t} />}
      </motion.div>
    </section>
  );
}
