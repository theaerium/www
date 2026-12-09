"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Ghost, MiniMark, MiniStack, Plate, PLATE } from "./plates";
import { BlitzQuotes, BuildCard, DrawingCard, ReviewCard } from "./cards";

type Moment = {
  title: string;
  when: string;
  body: string;
  extra?: string;
  rows?: [string, string][];
  /** Positions on the 1160 × 600 desktop stage. */
  copy: CSSProperties;
  visual: CSSProperties;
  card: ReactNode;
};

const MOMENTS: Moment[] = [
  {
    title: "Bring one problem",
    when: "Before the visit",
    body: "Bring your most pressing challenges, show us how you handle it today, and the data it needs.",
    copy: { left: 48, top: 56, width: 340 },
    visual: { left: 850, top: 216, width: 290 },
    card: <DrawingCard />,
  },
  {
    title: "We come to you",
    when: "3–5 days on site",
    body: "Aerium engineers build beside your team for 3–5 days with your real data and the context of your challenges.",
    rows: [
      ["On site with your team", "Your estimators shape it as it’s built"],
      ["On your own data", "Connected where it already lives, API or not"],
    ],
    copy: { left: 48, top: 56, width: 340 },
    visual: { left: 850, top: 104, width: 300 },
    card: <BuildCard />,
  },
  {
    title: "Run it on a real job",
    when: "The last day",
    body: "By the end, your team will have a real solution that they can use today.",
    extra: "The workflow does the legwork. Your people make the call.",
    copy: { left: 48, top: 56, width: 252 },
    visual: { left: 676, top: 36, width: 456 },
    card: <ReviewCard />,
  },
  {
    title: "Reimagine what’s possible",
    when: "What comes next",
    body: "Witness how AI can fundamentally change how your team operates, with no commitment to continue afterwards.",
    copy: { left: 48, top: 56, width: 300 },
    visual: { left: 736, top: 156, width: 376 },
    card: <BlitzQuotes />,
  },
];

/*
 * Plate positions per step on the desktop stage: [x, y, visible, scale].
 * Steps 1–3 stack the plates; step 4 settles them into the Aerium mark
 * (smaller, flat, closer together).
 */
const MARK_SCALE = 130 / PLATE.hw;
const STEPS = [
  { plates: [[650, 440, 1], [650, 272, 0], [650, 154, 0]], ghosts: [0, 1, 1], gx: 650, connector: [820, 440, 850] },
  { plates: [[650, 440, 1], [650, 322, 1], [650, 154, 0]], ghosts: [0, 0, 1], gx: 650, connector: [820, 322, 850] },
  { plates: [[490, 440, 1], [490, 322, 1], [490, 204, 1]], ghosts: [0, 0, 0], gx: 490, connector: [660, 204, 676] },
  {
    plates: [[532, 357, 1, MARK_SCALE], [532, 300, 1, MARK_SCALE], [532, 243, 1, MARK_SCALE]],
    ghosts: [0, 0, 0],
    gx: 532,
    connector: null,
  },
] as const;
const SLOT_Y = [440, 322, 204];

const STAGE_W = 1160;
const STAGE_H = 600;
/** Scroll distance (in viewport heights) that each step holds the stage pinned. */
const STEP_VH = 70;

function Copy({ m }: { m: Moment }) {
  return (
    <>
      <h3 className="bz-copy-title">{m.title}</h3>
      <p className="bz-copy-body">{m.body}</p>
      {m.extra && <p className="bz-copy-body">{m.extra}</p>}
      {m.rows && (
        <div className="bz-rows">
          {m.rows.map(([title, sub]) => (
            <div key={title}>
              <strong>{title}</strong>
              <span>{sub}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default function BlitzVisit() {
  const [step, setStep] = useState(0);
  const [scale, setScale] = useState(1);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  // Scroll position inside the pinned track picks the step.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track || track.offsetParent === null) return;
      const rect = track.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      if (travel <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      setStep(Math.min(MOMENTS.length - 1, Math.floor(progress * MOMENTS.length)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scale the fixed-size stage to fit both the column width and the viewport height.
  useEffect(() => {
    const fit = () => {
      const box = pinnedRef.current;
      if (!box) return;
      const tabs = tabsRef.current?.offsetHeight ?? 0;
      const available = window.innerHeight - 64 - tabs - 32 - 40;
      setScale(Math.max(0.6, Math.min(1, box.clientWidth / STAGE_W, available / STAGE_H)));
    };
    fit();
    const observer = new ResizeObserver(fit);
    if (pinnedRef.current) observer.observe(pinnedRef.current);
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  // Selecting a heading scrolls to the middle of that step, so scroll and selection stay in sync.
  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const travel = track.offsetHeight - window.innerHeight;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: top + (travel * (index + 0.5)) / MOMENTS.length, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const onTabKey = (event: React.KeyboardEvent) => {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (step + delta + MOMENTS.length) % MOMENTS.length;
    goTo(next);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  };

  const s = STEPS[step];

  return (
    <section className="bz-visit" id="how-it-works">
      <div className="b-wrap bz-visit-intro" data-reveal="stagger">
        <div className="b-eyebrow">How it works</div>
        <h2 className="b-h2">By the last day, your team runs it</h2>
        <p className="b-lede">Aerium engineers will visit your team on site to build with your people and deploy a real solution.</p>
      </div>

      {/* Desktop: headings and stage stay pinned while scrolling advances the steps. */}
      <div className="bz-track" ref={trackRef} style={{ height: `calc(100svh + ${STEP_VH * (MOMENTS.length - 1)}svh)` }}>
        <div className="bz-sticky">
          <div className="b-wrap bz-pinned" ref={pinnedRef}>
            <div
              className="bz-tabs"
              role="tablist"
              aria-label="The visit, step by step"
              ref={tabsRef}
              onKeyDown={onTabKey}
              style={{ width: STAGE_W * scale }}
            >
              {MOMENTS.map((m, i) => (
                <button
                  key={m.title}
                  type="button"
                  role="tab"
                  id={`bz-tab-${i}`}
                  aria-controls={`bz-panel-${i}`}
                  aria-selected={i === step}
                  tabIndex={i === step ? 0 : -1}
                  className="bz-tab"
                  onClick={() => goTo(i)}
                >
                  <span className="bz-tab-num">{i + 1} /</span>
                  <span className="bz-tab-title">{m.title}</span>
                  <span className="bz-tab-when">{m.when}</span>
                </button>
              ))}
            </div>

            <div className="bz-stage-fit" style={{ width: STAGE_W * scale, height: STAGE_H * scale }}>
              <div className={`bz-stage bz-step-${step + 1}`} style={{ transform: `scale(${scale})` }}>
                <svg className="bz-plates" width={STAGE_W} height={STAGE_H} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} aria-hidden="true">
                  {SLOT_Y.map((y, i) => (
                    <g key={`ghost-${i}`} className="bz-anim" style={{ transform: `translate(${s.gx}px, ${y}px)`, opacity: s.ghosts[i] }}>
                      <Ghost />
                    </g>
                  ))}
                  {s.plates.map((p, i) => (
                    <g
                      key={`plate-${i}`}
                      className="bz-anim bz-plate"
                      style={{ transform: `translate(${p[0]}px, ${p[1]}px) scale(${p[3] ?? 1})`, opacity: p[2] }}
                    >
                      <Plate index={i} />
                    </g>
                  ))}
                  {s.connector && (
                    <g className="bz-anim" style={{ transform: `translate(${s.connector[0]}px, ${s.connector[1]}px)` }}>
                      <path
                        d={`M6 0H${s.connector[2] - s.connector[0]}`}
                        fill="none"
                        stroke="#6B0F1A"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        strokeDasharray="0.5 5"
                      />
                      <circle r="3" fill="#6B0F1A" />
                    </g>
                  )}
                </svg>

                {MOMENTS.map((m, i) => (
                  <div
                    key={m.title}
                    id={`bz-panel-${i}`}
                    role="tabpanel"
                    aria-labelledby={`bz-tab-${i}`}
                    aria-hidden={i !== step}
                    inert={i !== step}
                    className={`bz-pane ${i === step ? "is-active" : ""}`}
                  >
                    <div className="bz-pane-copy" style={m.copy}>
                      <Copy m={m} />
                    </div>
                    <div className="bz-pane-visual" style={m.visual}>
                      {m.card}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet and mobile: the same four steps in sequence. */}
      <div className="b-wrap bz-sequence">
        {MOMENTS.map((m, i) => (
          <article key={m.title} className="bz-moment">
            <div className="bz-moment-top">
              <span className="bz-tab-num">{i + 1} /</span>
              <span className="bz-tab-when">{m.when}</span>
            </div>
            <h3 className="bz-moment-title">{m.title}</h3>
            <p className="bz-moment-body">{m.body}</p>
            <div className="bz-moment-visual">
              {i < 3 ? <MiniStack placed={i + 1} /> : <MiniMark />}
              {m.card}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
