"use client";

import { TranslatedText } from "@/lib/i18n/translated-text";
import { useLanguage } from "@/lib/i18n/language";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Ghost, MiniMark, MiniStack, Plate, PLATE } from "./plates";
import { BlitzQuotes, BuildCard, DrawingCard, ReviewCard } from "./cards";

type Moment = {
  title: string;
  when: string;
  body: string;
  extra?: string;
  rows?: [string, string][];
  /** Horizontal positions on the 1160 × 600 desktop stage; copy and visual are centred vertically. */
  copy: CSSProperties;
  visual: CSSProperties;
  card: ReactNode;
};

const MOMENTS: Moment[] = [
  {
    title: "Bring one problem",
    when: "Before the visit",
    body: "Bring your most pressing challenges, show us how you handle it today, and the data it needs.",
    copy: { left: 56, width: 330 },
    visual: { left: 804, width: 300 },
    card: <DrawingCard />,
  },
  {
    title: "We come to you",
    when: "3 to 5 days on site",
    body: "Aerium engineers build beside your team for 3 to 5 days with your real data and the context of your challenges.",
    rows: [
      ["On site with your team", "Your estimators shape it as it’s built"],
      ["On your own data", "Connected where it already lives, API or not"],
    ],
    copy: { left: 56, width: 330 },
    visual: { left: 804, width: 300 },
    card: <BuildCard />,
  },
  {
    title: "Run it on a real job",
    when: "The last day",
    body: "By the end, your team will have a real solution that they can use today.",
    extra: "The workflow does the legwork. Your people make the call.",
    copy: { left: 56, width: 236 },
    visual: { left: 664, width: 440 },
    card: <ReviewCard />,
  },
  {
    title: "Reimagine what’s possible",
    when: "What comes next",
    body: "Witness how AI can fundamentally change how your team operates, with no commitment to continue afterwards.",
    copy: { left: 56, width: 300 },
    visual: { left: 728, width: 376 },
    card: <BlitzQuotes />,
  },
];

/*
 * Plate positions per step on the desktop stage: [x, y, visible, scale].
 * Steps 1–3 stack the plates; step 4 settles them into the Aerium mark
 * (smaller, flat, closer together). Every step keeps 56px clear on the
 * left and right of the stage, and the stack is centred vertically.
 */
const MARK_SCALE = 130 / PLATE.hw;
const RUN_SCALE = 0.92;
const STEPS = [
  {
    plates: [
      [604, 412, 1],
      [604, 244, 0],
      [604, 126, 0],
    ],
    ghosts: [0, 1, 1],
    gx: 604,
    connector: [774, 412, 804],
  },
  {
    plates: [
      [604, 412, 1],
      [604, 294, 1],
      [604, 126, 0],
    ],
    ghosts: [0, 0, 1],
    gx: 604,
    connector: [774, 294, 804],
  },
  {
    plates: [
      [480, 412, 1, RUN_SCALE],
      [480, 294, 1, RUN_SCALE],
      [480, 176, 1, RUN_SCALE],
    ],
    ghosts: [0, 0, 0],
    gx: 480,
    connector: [480 + PLATE.hw * RUN_SCALE, 176, 664],
  },
  {
    plates: [
      [542, 357, 1, MARK_SCALE],
      [542, 300, 1, MARK_SCALE],
      [542, 243, 1, MARK_SCALE],
    ],
    ghosts: [0, 0, 0],
    gx: 542,
    connector: null,
  },
] as const;
const SLOT_Y = [412, 294, 176];

const STAGE_W = 1160;
const STAGE_H = 600;
/** Pinned layout: nav (64) + breathing room above the headings, gap to the panel, room below it. */
const PIN_TOP = 96;
const TAB_GAP = 24;
const PIN_BOTTOM = 32;
/** Beyond this the panel stops growing and the pinned block centres in the viewport instead. */
const PANEL_MAX = 760;
/** Scroll distance (in viewport heights) that each step holds the stage pinned. */
const STEP_VH = 70;

function Copy({ m }: { m: Moment }) {
  const { t: localize } = useLanguage();
  return (
    <>
      <h3 className="bz-copy-title">{localize(m.title)}</h3>
      <p className="bz-copy-body">{localize(m.body)}</p>
      {m.extra && <p className="bz-copy-body">{localize(m.extra)}</p>}
      {m.rows && (
        <div className="bz-rows">
          {m.rows.map(([title, sub]) => (
            <div key={title}>
              <strong>{localize(title)}</strong>
              <span>{localize(sub)}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default function BlitzVisit() {
  const { t: localize } = useLanguage();
  const [step, setStep] = useState(0);
  // Stage scale and its offset inside the panel, all computed here so placement never depends on stylesheet timing.
  const [fit, setFit] = useState({ scale: 1, height: STAGE_H, x: 0, y: 0 });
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
      setStep(
        Math.min(MOMENTS.length - 1, Math.floor(progress * MOMENTS.length)),
      );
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

  // The panel spans the column and fills the height left under the headings;
  // the fixed-size stage scales to fit inside it and sits in the middle.
  useEffect(() => {
    const fit = () => {
      const box = pinnedRef.current;
      if (!box) return;
      const tabs = tabsRef.current?.offsetHeight ?? 0;
      const room = window.innerHeight - PIN_TOP - tabs - TAB_GAP - PIN_BOTTOM;
      const height = Math.min(PANEL_MAX, room);
      const scale = Math.max(
        0.6,
        Math.min(1, box.clientWidth / STAGE_W, height / STAGE_H),
      );
      const panel = Math.max(height, STAGE_H * scale);
      setFit({
        scale,
        height: panel,
        x: Math.round((box.clientWidth - STAGE_W * scale) / 2),
        y: Math.round((panel - STAGE_H * scale) / 2),
      });
    };
    fit();
    const observer = new ResizeObserver(fit);
    if (pinnedRef.current) observer.observe(pinnedRef.current);
    if (tabsRef.current) observer.observe(tabsRef.current);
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
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: top + (travel * (index + 0.5)) / MOMENTS.length,
      behavior: reduce ? "auto" : "smooth",
    });
  }, []);

  const onTabKey = (event: React.KeyboardEvent) => {
    const delta =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (step + delta + MOMENTS.length) % MOMENTS.length;
    goTo(next);
    tabsRef.current
      ?.querySelectorAll<HTMLButtonElement>("[role=tab]")
      [next]?.focus();
  };

  const s = STEPS[step];

  return (
    <section className="bz-visit" id="how-it-works">
      <div className="b-wrap bz-visit-intro" data-reveal="stagger">
        <div className="b-eyebrow">
          <TranslatedText>{"Why Aerium Accelerate works"}</TranslatedText>
        </div>
        <h2 className="b-h2">
          <TranslatedText>
            {"By the last day, your team runs it"}
          </TranslatedText>
        </h2>
        <p className="b-lede">
          <TranslatedText>
            {
              "Aerium engineers will visit your team on site to build with your people and deploy a real solution."
            }
          </TranslatedText>
        </p>
      </div>

      {/* Desktop: headings and stage stay pinned while scrolling advances the steps. */}
      <div
        className="bz-track"
        ref={trackRef}
        style={{
          height: `calc(100svh + ${STEP_VH * (MOMENTS.length - 1)}svh)`,
        }}
      >
        <div className="bz-sticky">
          <div className="b-wrap bz-pinned" ref={pinnedRef}>
            <div
              className="bz-tabs"
              role="tablist"
              aria-label={localize("The visit, step by step")}
              ref={tabsRef}
              onKeyDown={onTabKey}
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
                  <span className="bz-tab-title">{localize(m.title)}</span>
                  <span className="bz-tab-when">{localize(m.when)}</span>
                </button>
              ))}
            </div>

            <div className="bz-stage-fit" style={{ height: fit.height }}>
              <div
                className={`bz-stage bz-step-${step + 1}`}
                style={{
                  left: fit.x,
                  top: fit.y,
                  transform: `scale(${fit.scale})`,
                  transformOrigin: "0 0",
                }}
              >
                <svg
                  className="bz-plates"
                  width={STAGE_W}
                  height={STAGE_H}
                  viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
                  aria-hidden="true"
                >
                  {SLOT_Y.map((y, i) => (
                    <g
                      key={`ghost-${i}`}
                      className="bz-anim"
                      style={{
                        transform: `translate(${s.gx}px, ${y}px)`,
                        opacity: s.ghosts[i],
                      }}
                    >
                      <Ghost />
                    </g>
                  ))}
                  {s.plates.map((p, i) => (
                    <g
                      key={`plate-${i}`}
                      className="bz-anim bz-plate"
                      style={{
                        transform: `translate(${p[0]}px, ${p[1]}px) scale(${p[3] ?? 1})`,
                        opacity: p[2],
                      }}
                    >
                      <Plate index={i} />
                    </g>
                  ))}
                  {s.connector && (
                    <g
                      className="bz-anim"
                      style={{
                        transform: `translate(${s.connector[0]}px, ${s.connector[1]}px)`,
                      }}
                    >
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
              <span className="bz-tab-when">{localize(m.when)}</span>
            </div>
            <h3 className="bz-moment-title">{localize(m.title)}</h3>
            <p className="bz-moment-body">{localize(m.body)}</p>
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
