/**
 * The three angled plates of the Accelerate walkthrough, drawn like the plates in the
 * Aerium mark. Each plate carries what that step produces: the customer's drawing,
 * the workflow built on site, and the result their team runs on a real job.
 */

export const PLATE = { hw: 170, hh: 83, t: 12 } as const;

const pts = (list: number[][]) => list.map((p) => p.join(",")).join(" ");

const ink = { fill: "none", stroke: "#111111" } as const;

function DrawingArt() {
  return (
    <>
      <rect x="8" y="8" width="84" height="84" {...ink} strokeOpacity={0.25} strokeWidth={0.6} />
      <path d="M20 22H80V58H62V78H20Z" {...ink} strokeOpacity={0.7} strokeWidth={0.9} />
      <path d="M20 44H80" fill="none" stroke="#6B0F1A" strokeWidth={0.7} strokeDasharray="2 1.5" />
      {[[30, 32], [70, 32], [30, 68], [50, 68]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" {...ink} strokeOpacity={0.7} strokeWidth={0.7} />
      ))}
      <path d="M20 86H62M66 80H90M66 85H84" {...ink} strokeOpacity={0.35} strokeWidth={0.6} />
    </>
  );
}

function FlowArt() {
  return (
    <>
      <path
        d="M24 24C24 40 50 40 50 50M76 24C76 40 50 40 50 50M24 76C24 62 50 62 50 50M76 76C76 62 50 62 50 50"
        {...ink}
        strokeOpacity={0.45}
        strokeWidth={0.8}
        strokeDasharray="0.4 2.4"
        strokeLinecap="round"
      />
      {[[16, 18], [68, 18], [16, 71]].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="16" height="11" fill="#FFFFFF" stroke="#111111" strokeOpacity={0.6} strokeWidth={0.6} />
      ))}
      <rect x="68" y="71" width="16" height="11" fill="#FFFFFF" stroke="#6B0F1A" strokeWidth={0.7} />
      <rect x="40" y="44" width="20" height="12" fill="#111111" />
      <circle cx="45" cy="50" r="1.6" fill="#6B0F1A" />
    </>
  );
}

function RunArt() {
  return (
    <>
      <path d="M18 26H58M18 38H52M18 50H62" {...ink} strokeOpacity={0.35} strokeWidth={2.2} />
      <path d="M70 26H82M70 38H82M70 50H82" {...ink} strokeOpacity={0.6} strokeWidth={2.2} />
      <path d="M18 62H82" {...ink} strokeOpacity={0.25} strokeWidth={0.6} />
      <path d="M18 72H60" {...ink} strokeOpacity={0.8} strokeWidth={3} />
      <circle cx="76" cy="76" r="8" fill="#6B0F1A" />
      <path d="M72.5 76.2l2.4 2.4 4.6-5" fill="none" stroke="#FFFFFF" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

const ARTS = [DrawingArt, FlowArt, RunArt];

type PlateProps = { index: number; cx?: number; cy?: number; hw?: number; hh?: number; t?: number };

/** One plate with its two side faces, top face, and artwork projected onto the top. */
export function Plate({ index, cx = 0, cy = 0, hw = PLATE.hw, hh = PLATE.hh, t = PLATE.t }: PlateProps) {
  const Art = ARTS[index];
  const a = hw / 100;
  const b = hh / 100;
  return (
    <>
      <polygon
        className="bz-plate-side"
        points={pts([[cx - hw, cy], [cx, cy + hh], [cx, cy + hh + t], [cx - hw, cy + t]])}
        fill="#E4DFDC"
        stroke="#111111"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      <polygon
        className="bz-plate-side"
        points={pts([[cx, cy + hh], [cx + hw, cy], [cx + hw, cy + t], [cx, cy + hh + t]])}
        fill="#D4CDCA"
        stroke="#111111"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      <polygon
        className="bz-plate-top"
        points={pts([[cx, cy - hh], [cx + hw, cy], [cx, cy + hh], [cx - hw, cy]])}
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <g className="bz-plate-art" transform={`matrix(${a} ${b} ${-a} ${b} ${cx} ${cy - hh})`}>
        <Art />
      </g>
    </>
  );
}

/** Dashed outline marking where a plate will land. */
export function Ghost({ cx = 0, cy = 0, hw = PLATE.hw, hh = PLATE.hh }: { cx?: number; cy?: number; hw?: number; hh?: number }) {
  return (
    <polygon
      points={pts([[cx, cy - hh], [cx + hw, cy], [cx, cy + hh], [cx - hw, cy]])}
      fill="none"
      stroke="#111111"
      strokeOpacity={0.28}
      strokeWidth={1.2}
      strokeDasharray="4 5"
    />
  );
}

/** Small static stack for the mobile sequence: `placed` plates, ghosts for the rest. */
export function MiniStack({ placed }: { placed: number }) {
  const size = { hw: 84, hh: 41, t: 7 };
  return (
    <svg width="290" height="206" viewBox="0 0 290 206" aria-hidden="true" className="bz-mini">
      {[0, 1, 2].map((i) => {
        const cy = 155 - i * 54;
        return i < placed ? (
          <Plate key={i} index={i} cx={145} cy={cy} {...size} />
        ) : (
          <Ghost key={i} cx={145} cy={cy} hw={size.hw} hh={size.hh} />
        );
      })}
    </svg>
  );
}

/** The three plates settled into the Aerium mark. */
export function MiniMark() {
  return (
    <svg width="290" height="150" viewBox="0 0 290 150" aria-hidden="true" className="bz-mini">
      {[104, 72, 40].map((y) => (
        <polygon
          key={y}
          points={pts([[145, y - 36], [219, y], [145, y + 36], [71, y]])}
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
