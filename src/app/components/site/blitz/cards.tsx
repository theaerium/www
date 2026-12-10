"use client";

import { TranslatedText } from "@/lib/i18n/translated-text";
import { useLanguage } from "@/lib/i18n/language";

import { useState } from "react";

/*
 * Tightly cropped product panels for the Accelerate walkthrough. One part, BRKT-2207,
 * runs through every step so a visitor can follow it from drawing to decision.
 * Built on the homepage panel primitives (b-panel, b-pill, b-forge-*).
 */

const HOLES = [
  [70, 42],
  [170, 42],
  [70, 106],
  [120, 106],
];

export function DrawingCard() {
  const { t: localize } = useLanguage();
  return (
    <div className="b-panel bz-card">
      <div className="b-panel-head bz-card-head">
        <div className="b-panel-title">
          <span className="b-dot" />
          <TranslatedText>{"BRKT-2207 · Rev C"}</TranslatedText>
        </div>
        <div className="bz-card-sub">
          <TranslatedText>
            {"Mounting bracket, from your drawing vault"}
          </TranslatedText>
        </div>
      </div>
      <svg
        className="bz-drawing"
        width="278"
        height="150"
        viewBox="0 0 278 150"
        role="img"
        aria-label={localize("Part drawing for bracket BRKT-2207")}
      >
        <path
          d="M50 14H190M50 10V18M190 10V18M38 24V124M34 24H42M34 124H42"
          fill="none"
          stroke="#6B6466"
          strokeWidth={0.8}
        />
        <text x="120" y="10" textAnchor="middle" className="bz-drawing-dim">
          220
        </text>
        <text x="14" y="77" className="bz-drawing-dim">
          140
        </text>
        <path
          d="M50 24H190V92H146V124H50Z"
          fill="none"
          stroke="#111111"
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
        <path
          d="M50 62H190"
          fill="none"
          stroke="#6B0F1A"
          strokeDasharray="4 3"
        />
        <text x="194" y="65" className="bz-drawing-note">
          <TranslatedText>{"BEND 90°"}</TranslatedText>
        </text>
        {HOLES.map(([x, y]) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="5"
            fill="none"
            stroke="#111111"
          />
        ))}
        <rect
          x="194"
          y="100"
          width="78"
          height="42"
          fill="none"
          stroke="#DDDADA"
        />
        <text x="200" y="114" className="bz-drawing-title">
          <TranslatedText>{"304 SS"}</TranslatedText>
        </text>
        <text x="200" y="125" className="bz-drawing-dim">
          <TranslatedText>{"t = 3 mm"}</TranslatedText>
        </text>
        <text x="200" y="136" className="bz-drawing-dim">
          <TranslatedText>{"4 holes, 1 bend"}</TranslatedText>
        </text>
      </svg>
      <div className="bz-card-foot">
        <span>
          <TranslatedText>{"Attached to RFQ-4471"}</TranslatedText>
        </span>
        <span className="b-pill">
          <TranslatedText>{"Qty 500"}</TranslatedText>
        </span>
      </div>
    </div>
  );
}

const READ_FROM_DRAWING = [
  ["Material", "304 SS, 3 mm"],
  ["Bends", "1 × 90°"],
  ["Holes", "4 × Ø6.5 mm"],
  ["Flat size", "220 × 140 mm"],
];

const MATCHED = [
  { label: "Past jobs", share: 72, count: "18,240" },
  { label: "Routings", share: 38, count: "6,912" },
  { label: "Machine logs", share: 100, count: "2.3M" },
];

export function BuildCard() {
  const { t: localize } = useLanguage();
  return (
    <div className="b-panel bz-card">
      <div className="b-panel-head bz-card-head">
        <div className="b-panel-title">
          <span className="b-dot" />
          <TranslatedText>{"setup-hours · BRKT-2207"}</TranslatedText>
        </div>
        <div className="bz-card-sub">
          <TranslatedText>{"Taking shape on site, day 3"}</TranslatedText>
        </div>
      </div>
      <div className="bz-card-section">
        <div className="b-panel-label">
          <TranslatedText>{"Read from the drawing"}</TranslatedText>
        </div>
        {READ_FROM_DRAWING.map(([k, v]) => (
          <div key={k} className="bz-kv">
            <span>{localize(k)}</span>
            <span>{localize(v)}</span>
          </div>
        ))}
      </div>
      <div className="bz-card-section bz-card-bars">
        <div className="b-panel-label">
          <TranslatedText>{"Matched against"}</TranslatedText>
        </div>
        {MATCHED.map((row) => (
          <div key={row.label} className="b-forge-bar">
            <span>{localize(row.label)}</span>
            <span className="b-forge-track">
              <span style={{ width: `${row.share}%` }} />
            </span>
            <span className="b-forge-count">{localize(row.count)}</span>
          </div>
        ))}
      </div>
      <div className="bz-card-foot">
        <span>
          <TranslatedText>{"37 similar parts found"}</TranslatedText>
        </span>
        <span className="b-pill b-pill-burgundy">
          <TranslatedText>{"Building"}</TranslatedText>
        </span>
      </div>
    </div>
  );
}

const SETUP = [
  ["Laser cut", "0.4 h"],
  ["Press brake, 1 bend", "0.9 h"],
  ["Hardware inserts × 4", "0.5 h"],
  ["Deburr and first-article check", "0.3 h"],
];

export function ReviewCard() {
  const { t: localize } = useLanguage();
  const [approved, setApproved] = useState(false);
  return (
    <div className="b-panel bz-card bz-review">
      <div className="b-panel-head bz-card-head bz-review-head">
        <div>
          <div className="b-panel-title">
            <span className="b-dot" />
            <TranslatedText>{"RFQ-4471 · Setup hours"}</TranslatedText>
          </div>
          <div className="bz-card-sub">
            <TranslatedText>{"Dana Ruiz, Estimator"}</TranslatedText>
          </div>
        </div>
        <span className="b-pill b-pill-burgundy">
          <TranslatedText>{"Live job"}</TranslatedText>
        </span>
      </div>
      <div className="bz-card-section">
        <div className="b-panel-label">
          <TranslatedText>{"Input"}</TranslatedText>
        </div>
        <div className="bz-input">
          <svg width="76" height="52" viewBox="0 0 76 52" aria-hidden="true">
            <rect
              x="0.5"
              y="0.5"
              width="75"
              height="51"
              fill="#FFFFFF"
              stroke="#E4DFDC"
            />
            <path d="M12 9H64V34H48V44H12Z" fill="none" stroke="#111111" />
            <path
              d="M12 23H64"
              fill="none"
              stroke="#6B0F1A"
              strokeWidth={0.8}
              strokeDasharray="3 2"
            />
            {[
              [20, 16],
              [56, 16],
              [20, 38],
              [34, 38],
            ].map(([x, y]) => (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r="2.2"
                fill="none"
                stroke="#111111"
                strokeWidth={0.8}
              />
            ))}
          </svg>
          <div>
            <div className="bz-input-title">
              <TranslatedText>{"BRKT-2207 · Rev C"}</TranslatedText>
            </div>
            <div className="bz-card-sub">
              <TranslatedText>{"Qty 500, 304 SS, 3 mm"}</TranslatedText>
            </div>
          </div>
        </div>
      </div>
      <div className="bz-card-section">
        <div className="b-panel-label">
          <TranslatedText>{"Proposed setup hours"}</TranslatedText>
        </div>
        {SETUP.map(([k, v]) => (
          <div key={k} className="bz-kv bz-kv-strong">
            <span>{localize(k)}</span>
            <span>{localize(v)}</span>
          </div>
        ))}
        <div className="bz-total">
          <div>
            <div className="bz-card-sub">
              <TranslatedText>{"Based on 37 similar past jobs"}</TranslatedText>
            </div>
            <span className="b-pill b-pill-burgundy">
              <TranslatedText>{"92% confidence"}</TranslatedText>
            </span>
          </div>
          <div className="bz-total-value">
            <span className="bz-card-sub">
              <TranslatedText>{"Total setup"}</TranslatedText>
            </span>
            <strong>
              <TranslatedText>{"2.1 h"}</TranslatedText>
            </strong>
          </div>
        </div>
      </div>
      <div className="bz-card-section bz-decision">
        <div className="bz-decision-head">
          <span className="b-panel-label">
            <TranslatedText>{"Dana’s call"}</TranslatedText>
          </span>
          <span className="bz-card-sub">
            <TranslatedText>
              {"Last run of this part: 2.8 h, job 18-552"}
            </TranslatedText>
          </span>
        </div>
        {approved ? (
          <div className="bz-approved" role="status">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="8" fill="#6B0F1A" />
              <path
                d="M4.6 8.2l2.2 2.2 4.6-4.8"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <TranslatedText>
              {"Approved by Dana, sent to the quote"}
            </TranslatedText>
          </div>
        ) : (
          <div className="bz-decision-actions">
            <button
              type="button"
              className="b-btn b-btn-burgundy bz-btn-sm"
              onClick={() => setApproved(true)}
            >
              <TranslatedText>{"Approve 2.1 h"}</TranslatedText>
            </button>
            <button type="button" className="b-btn bz-btn-sm bz-btn-quiet">
              <TranslatedText>{"Adjust hours"}</TranslatedText>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function BlitzQuotes() {
  return (
    <div className="bz-quotes">
      <blockquote>
        <p>
          <TranslatedText>{"“Santa is real”"}</TranslatedText>
        </p>
        <cite>
          <TranslatedText>
            {"Supply Chain Lead at $2B public manufacturer"}
          </TranslatedText>
        </cite>
      </blockquote>
      <blockquote>
        <p>
          <TranslatedText>
            {"“What we accomplished felt like voodoo”"}
          </TranslatedText>
        </p>
        <cite>
          <TranslatedText>
            {
              "President of an engineered-to-order material handling manufacturer"
            }
          </TranslatedText>
        </cite>
      </blockquote>
    </div>
  );
}
