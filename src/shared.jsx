import React, { useLayoutEffect, useRef } from "react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
const ease = [0.22, 1, 0.36, 1];
export const pad = (n) => String(n).padStart(2, "0");
export const change = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease },
};
export function Title({ lines }) {
  return (
    <h2>
      <strong>{lines[0]}</strong> <em>{lines[1]}</em>
    </h2>
  );
}
export function Copy({ text }) {
  return text.map((p) => <p key={p}>{p}</p>);
}
export function Magnet({ className = "", children, ...props }) {
  function move(e) {
    if (
      e.pointerType !== "mouse" ||
      document.documentElement.dataset.still === "true"
    )
      return;
    const a = e.currentTarget,
      r = a.getBoundingClientRect();
    a.style.translate = [
      (e.clientX - r.left - r.width / 2) * 0.13 + "px",
      (e.clientY - r.top - r.height / 2) * 0.25 + "px",
    ].join(" ");
  }
  return (
    <a
      {...props}
      className={"action " + className}
      onPointerMove={move}
      onPointerLeave={(e) => (e.currentTarget.style.translate = "")}
    >
      {children}
    </a>
  );
}
export function Dialog({ children, label, close, step, t, kind }) {
  const ref = useRef();
  useLayoutEffect(() => {
    const d = ref.current;
    const before = document.activeElement;
    d.showModal();
    return () => {
      d.close();
      before?.focus({ preventScroll: true });
    };
  }, []);
  const start = useRef(null);
  return (
    <dialog
      className={kind}
      aria-label={label}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (step && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = start.current - e.changedTouches[0].clientX;
        if (step && Math.abs(dx) > 70) step(Math.sign(dx));
      }}
    >
      <div className="dialogInner">
        <button className="icon close" aria-label={t.ui[2]} onClick={close}>
          <X />
        </button>
        {children}
        {step && (
          <div className="step">
            <button
              className="icon"
              onClick={() => step(-1)}
              aria-label={t.ui[3]}
            >
              <ArrowLeft />
            </button>
            <button
              className="icon"
              onClick={() => step(1)}
              aria-label={t.ui[4]}
            >
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
export function Filters({ items, active, set, label }) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {items.map((name, i) => (
        <button
          key={name}
          aria-pressed={active === i}
          onClick={() => set(i)}
          onKeyDown={(e) => {
            if (
              ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(
                e.key,
              )
            ) {
              e.preventDefault();
              const next =
                (i +
                  (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1) +
                  items.length) %
                items.length;
              set(next);
              e.currentTarget.parentNode.children[next].focus();
            }
          }}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
