"use client";

import { useState } from "react";

/*
 * Tightly cropped product panels for the Accelerate walkthrough. One part, BRKT-2207,
 * runs through every step so a visitor can follow it from drawing to decision.
 * Built on the homepage panel primitives (b-panel, b-pill, b-forge-*).
 */

const HOLES = [[70, 42], [170, 42], [70, 106], [120, 106]];

export function DrawingCard() {
  return (
    <div className="b-panel bz-card">
      <div className="b-panel-head bz-card-head">
        <div className="b-panel-title">
          <span className="b-dot" />
          BRKT-2207 · Rev C
        </div>
        <div className="bz-card-sub">Mounting bracket, from your drawing vault</div>
      </div>
      <svg className="bz-drawing" width="278" height="150" viewBox="0 0 278 150" role="img" aria-label="Part drawing for bracket BRKT-2207">
        <path d="M50 14H190M50 10V18M190 10V18M38 24V124M34 24H42M34 124H42" fill="none" stroke="#6B6466" strokeWidth={0.8} />
        <text x="120" y="10" textAnchor="middle" className="bz-drawing-dim">220</text>
        <text x="14" y="77" className="bz-drawing-dim">140</text>
        <path d="M50 24H190V92H146V124H50Z" fill="none" stroke="#111111" strokeWidth={1.2} strokeLinejoin="round" />
        <path d="M50 62H190" fill="none" stroke="#6B0F1A" strokeDasharray="4 3" />
        <text x="194" y="65" className="bz-drawing-note">BEND 90°</text>
        {HOLES.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="none" stroke="#111111" />
        ))}
        <rect x="194" y="100" width="78" height="42" fill="none" stroke="#DDDADA" />
        <text x="200" y="114" className="bz-drawing-title">304 SS</text>
        <text x="200" y="125" className="bz-drawing-dim">t = 3 mm</text>
        <text x="200" y="136" className="bz-drawing-dim">4 holes, 1 bend</text>
      </svg>
      <div className="bz-card-foot">
        <span>Attached to RFQ-4471</span>
        <span className="b-pill">Qty 500</span>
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
  return (
    <div className="b-panel bz-card">
      <div className="b-panel-head bz-card-head">
        <div className="b-panel-title">
          <span className="b-dot" />
          setup-hours · BRKT-2207
        </div>
        <div className="bz-card-sub">Taking shape on site, day 3</div>
      </div>
      <div className="bz-card-section">
        <div className="b-panel-label">Read from the drawing</div>
        {READ_FROM_DRAWING.map(([k, v]) => (
          <div key={k} className="bz-kv">
            <span>{k}</span>
            <span>{v}</span>
          </div>
        ))}
      </div>
      <div className="bz-card-section bz-card-bars">
        <div className="b-panel-label">Matched against</div>
        {MATCHED.map((row) => (
          <div key={row.label} className="b-forge-bar">
            <span>{row.label}</span>
            <span className="b-forge-track">
              <span style={{ width: `${row.share}%` }} />
            </span>
            <span className="b-forge-count">{row.count}</span>
          </div>
        ))}
      </div>
      <div className="bz-card-foot">
        <span>37 similar parts found</span>
        <span className="b-pill b-pill-burgundy">Building</span>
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
  const [approved, setApproved] = useState(false);
  return (
    <div className="b-panel bz-card bz-review">
      <div className="b-panel-head bz-card-head bz-review-head">
        <div>
          <div className="b-panel-title">
            <span className="b-dot" />
            RFQ-4471 · Setup hours
          </div>
          <div className="bz-card-sub">Dana Ruiz, Estimator</div>
        </div>
        <span className="b-pill b-pill-burgundy">Live job</span>
      </div>
      <div className="bz-card-section">
        <div className="b-panel-label">Input</div>
        <div className="bz-input">
          <svg width="76" height="52" viewBox="0 0 76 52" aria-hidden="true">
            <rect x="0.5" y="0.5" width="75" height="51" fill="#FFFFFF" stroke="#E4DFDC" />
            <path d="M12 9H64V34H48V44H12Z" fill="none" stroke="#111111" />
            <path d="M12 23H64" fill="none" stroke="#6B0F1A" strokeWidth={0.8} strokeDasharray="3 2" />
            {[[20, 16], [56, 16], [20, 38], [34, 38]].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="none" stroke="#111111" strokeWidth={0.8} />
            ))}
          </svg>
          <div>
            <div className="bz-input-title">BRKT-2207 · Rev C</div>
            <div className="bz-card-sub">Qty 500, 304 SS, 3 mm</div>
          </div>
        </div>
      </div>
      <div className="bz-card-section">
        <div className="b-panel-label">Proposed setup hours</div>
        {SETUP.map(([k, v]) => (
          <div key={k} className="bz-kv bz-kv-strong">
            <span>{k}</span>
            <span>{v}</span>
          </div>
        ))}
        <div className="bz-total">
          <div>
            <div className="bz-card-sub">Based on 37 similar past jobs</div>
            <span className="b-pill b-pill-burgundy">92% confidence</span>
          </div>
          <div className="bz-total-value">
            <span className="bz-card-sub">Total setup</span>
            <strong>2.1 h</strong>
          </div>
        </div>
      </div>
      <div className="bz-card-section bz-decision">
        <div className="bz-decision-head">
          <span className="b-panel-label">Dana’s call</span>
          <span className="bz-card-sub">Last run of this part: 2.8 h, job 18-552</span>
        </div>
        {approved ? (
          <div className="bz-approved" role="status">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="8" fill="#6B0F1A" />
              <path d="M4.6 8.2l2.2 2.2 4.6-4.8" fill="none" stroke="#FFFFFF" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Approved by Dana, sent to the quote
          </div>
        ) : (
          <div className="bz-decision-actions">
            <button type="button" className="b-btn b-btn-burgundy bz-btn-sm" onClick={() => setApproved(true)}>
              Approve 2.1 h
            </button>
            <button type="button" className="b-btn bz-btn-sm bz-btn-quiet">
              Adjust hours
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
        <p>“Santa is real”</p>
        <cite>Supply Chain Lead at $2B public manufacturer</cite>
      </blockquote>
      <blockquote>
        <p>“What we accomplished felt like voodoo”</p>
        <cite>President of an engineered-to-order material handling manufacturer</cite>
      </blockquote>
    </div>
  );
}
