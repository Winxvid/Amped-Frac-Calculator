import type { ReactNode } from 'react';
import type { BulletinFigureId } from '../types';
import {
  bulletinRodLoadLbf,
  FIGURE_EFFICIENCY,
  FIGURE_HHP_EXAMPLES,
  FIGURE_LOCKUP_RPM,
  FIGURE_OPERATING_PSI,
  FIGURE_PLUNGER_BORES,
  FIGURE_QUINT,
  FIGURE_ROD_PSI_MAX,
  FIGURE_ROD_RATIO,
  axisTicks,
  formatTick,
  gearRateRows,
  governingPressurePsi,
  hhpCurvePoints,
  rateAtConstantHhp,
  rateAtCrankRpm,
  ripplePercent,
  rippleSeries,
  rippleStats,
  rodLoadPressurePsi,
  rodLoadSeries,
} from './pumpMath';

type FigureCopy = {
  title: string;
  caption: string;
  description: string;
  assumptions: string;
};

const ROD_RATING = FIGURE_QUINT.maxRodLoadLbf;
const FLUID_PSI = FIGURE_QUINT.maxPsi;
const ROD_PSI_45 = rodLoadPressurePsi(FIGURE_QUINT.bore, ROD_RATING);
const GOVERNING_PSI = governingPressurePsi(FIGURE_QUINT.bore, ROD_RATING, FLUID_PSI);
const OPERATING_BPM = rateAtConstantHhp(1800, FIGURE_OPERATING_PSI);
const RATE_180 = rateAtCrankRpm(180, 5, 4.5, 8);
const TRI_RIPPLE = ripplePercent(3);
const QUIN_RIPPLE = ripplePercent(5);
const GEAR_ROWS = gearRateRows();

const PARTS: Array<[string, string, string]> = [
  ['1', 'Crankshaft', 'Turns engine rotation into the stroke. A heavy knock or metal in the oil points here.'],
  ['2', 'Connecting rod', 'Links the crank to the crosshead. A failed rod bearing shows as knock and falling oil pressure.'],
  ['3', 'Crosshead', 'Keeps the drive in a straight line. Side load here scores the plunger and the packing.'],
  ['4', 'Pony rod', 'Joins the crosshead to the plunger. A burr or a loose joint puts the plunger out of line.'],
  ['5', 'Stay rods', 'Hold the fluid end to the power end. Loose rods let the fluid end breathe and can break a rod.'],
  ['6', 'Plunger', 'Displaces the slurry. Scoring, taper, or a dull surface cuts packing life and rate.'],
  ['7', 'Packing and gland', 'Seal the plunger. Heat at startup means a dry bore; heat only at pressure means lube, a stuck discharge valve, or misalignment.'],
  ['8', 'Fluid-end block', 'Holds the bore and the valve decks. A crack or a weep from the block takes the pump out of service.'],
  ['9', 'Bore', 'The chamber the plunger sweeps. Wash or a crack at a bore intersection is a fatigue or erosion finding.'],
  ['10', 'Suction valve and seat', 'Opens on the suction stroke and seals on discharge. A washed seat lets fluid fall back and cuts rate.'],
  ['11', 'Discharge valve and seat', 'Opens on the discharge stroke and seals on suction. If it sticks open, discharge pressure stays on the packing.'],
  ['12', 'Suction manifold', 'Feeds every bore. A leak or a starved manifold shows up as knock on more than one pump.'],
  ['13', 'Discharge outlet', 'Carries high-pressure slurry out of the pump. A weep here is a pressure leak, not a packing drip.'],
  ['14', 'Covers', 'Close the valve bores. A leaking cover seal is found only after the pump is isolated and bled.'],
];

const COPY: Record<BulletinFigureId, FigureCopy> = {
  'pump-cutaway': {
    title: 'One crank turn pulls fluid in, then pushes it out',
    caption: 'The open valve is lifted off its seat. The closed valve is seated. Flow arrows follow the open path.',
    description: 'Section drawing of both pump strokes and the valve positions.',
    assumptions: 'Original dimension-free section. Valve timing is the ideal case, with no leak and no delay. Part order follows a typical valve-over-valve fluid end.',
  },
  'fluid-path': {
    title: 'The frac pump can only move what the suction side delivers',
    caption: 'Low-pressure flow is the thinner dashed line. High-pressure flow is the heavier solid line.',
    description: 'Process path from the tanks to the wellhead.',
    assumptions: 'Layout sketch, not a pad drawing. The site layout controls where the check valve, bleed-off, and relief sit.',
  },
  'pressure-traces': {
    title: 'A washed valve and a lost prime do not draw the same pressure trace',
    caption: 'Illustrative shape, not recorded data. Name the shape, then confirm it on the pump.',
    description: 'Three aligned traces for normal, lost prime, and a washed valve.',
    assumptions: 'The vertical scale is relative. These traces are not psi from a job.',
  },
  'rod-load-pressure': {
    title: 'A larger plunger reaches the same rod load at a lower pressure',
    caption: `The horizontal line is the example power-end rating of ${formatTick(ROD_RATING)} lbf. The shaded band above it is over that rating.`,
    description: 'Rod load chart for three plunger sizes.',
    assumptions: `Area = π × (diameter ÷ 2)², the same area used by the Rod Load calculator. Scale stops at ${formatTick(FIGURE_ROD_PSI_MAX)} psi. A 4.0 inch plunger meets ${formatTick(ROD_RATING)} lbf at ${formatTick(Math.round(rodLoadPressurePsi(4, ROD_RATING)))} psi, past this scale.`,
  },
  'hhp-rate-limit': {
    title: 'At fixed horsepower, higher pressure means less rate',
    caption: 'Each curve is an example horsepower, not a fleet rating. The shaded bands are horsepower-limited rate and pressure past the fluid-end ceiling.',
    description: 'Horsepower curves with both pressure ceilings marked.',
    assumptions: `HHP = BPM × psi ÷ 40.8. Fluid-end ceiling ${formatTick(FLUID_PSI)} psi. Rod-load ceiling for the 4.5 inch plunger ${formatTick(Math.round(ROD_PSI_45))} psi. Governing ceiling is the lower value, ${formatTick(GOVERNING_PSI)} psi.`,
  },
  'flow-ripple': {
    title: 'Five plungers deliver a smoother discharge than three',
    caption: `Triplex flow runs from ${TRI_RIPPLE.minPct.toFixed(1)}% to ${TRI_RIPPLE.maxPct.toFixed(1)}% of its average. Quintuplex flow runs from ${QUIN_RIPPLE.minPct.toFixed(1)}% to ${QUIN_RIPPLE.maxPct.toFixed(1)}%.`,
    description: 'Discharge ripple for a triplex and a quintuplex.',
    assumptions: `Connecting-rod ratio L/r = ${FIGURE_ROD_RATIO}, an assumption for this figure, not a measured pump dimension. Ideal valves, no compressibility.`,
  },
  'rate-vs-speed': {
    title: 'At the same crank speed, a larger plunger moves more rate',
    caption: `The marked point is the worked example: 4.5 inch plunger, 180 rpm, ${RATE_180.toFixed(1)} BPM.`,
    description: 'Rate versus crank speed for three plunger sizes.',
    assumptions: `Five plungers, 8 inch stroke, volumetric efficiency ${FIGURE_EFFICIENCY}. Displacement uses the Rod Load calculator formula.`,
  },
  'failure-map': {
    title: 'Read the failure from where the part is damaged',
    caption: 'Each mark is a place the crew can name after the pump is isolated and bled. The part decides the cause, not the story.',
    description: 'Map of common fluid-end failure locations.',
    assumptions: 'Location map for teaching. Inspection and repair follow the current OEM manual and the site procedure.',
  },
  'rate-falling-tree': {
    title: 'Rate is falling on one pump: decide what to check first',
    caption: 'Stay clear of the iron while the comparison is made. Open the pump only after it is isolated, bled, and locked out.',
    description: 'Decision flow for a falling rate on one pump.',
    assumptions: 'Teaching flow, not a site procedure. The pump operator and the treater make the rate call.',
  },
  'gear-choice': {
    title: 'Gear choice sets crank speed, and crank speed sets rate',
    caption: `Bars are calculated rate at ${formatTick(FIGURE_LOCKUP_RPM)} rpm lockup, 4.5 inch plunger, five plungers, 8 inch stroke, efficiency ${FIGURE_EFFICIENCY}.`,
    description: 'Calculated rate in each gear at lockup speed.',
    assumptions: `Crank speed equals lockup rpm divided by gear ratio and pinion ratio ${FIGURE_QUINT.pinionRatio}. Rate uses barrels per revolution and efficiency. These rates are examples at one engine speed, not a job plan.`,
  },
};

function FigureShell({
  id,
  number,
  children,
  extra,
}: {
  id: BulletinFigureId;
  number: number;
  children: ReactNode;
  extra?: ReactNode;
}) {
  const copy = COPY[id];
  return (
    <figure className="manual-figure">
      <figcaption>
        <span className="manual-figure-kicker">Figure {number}</span>
        <strong>{copy.title}</strong>
      </figcaption>
      <div className="manual-figure-plot">{children}</div>
      {extra}
      <p className="manual-figure-caption">{copy.caption}</p>
      <p className="manual-figure-note">{copy.assumptions}</p>
      <p className="manual-figure-desc">{copy.description}</p>
    </figure>
  );
}

function linePath(points: Array<{ x: number; y: number }>): string {
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ');
}

function ChartFrame({
  xTicks,
  yTicks,
  xMax,
  yMax,
  xMin = 0,
  yMin = 0,
  xTitle,
  yTitle,
  xFormat = (value: number) => formatTick(value),
  yFormat = (value: number) => formatTick(value),
  children,
  label,
}: {
  xTicks: number[];
  yTicks: number[];
  xMax: number;
  yMax: number;
  xMin?: number;
  yMin?: number;
  xTitle: string;
  yTitle: string;
  xFormat?: (value: number) => string;
  yFormat?: (value: number) => string;
  children: ReactNode;
  label: string;
}) {
  const left = 74;
  const top = 28;
  const width = 292;
  const height = 188;
  const x = (value: number) => left + ((value - xMin) / (xMax - xMin)) * width;
  const y = (value: number) => top + height - ((value - yMin) / (yMax - yMin)) * height;
  return (
    <svg viewBox="0 0 460 280" role="img" aria-label={label} className="fig-chart">
      {yTicks.map((tick) => (
        <g key={`y-${tick}`}>
          <line x1={left} y1={y(tick)} x2={left + width} y2={y(tick)} className="fig-grid" />
          <text x={left - 6} y={y(tick) + 3.5} textAnchor="end" className="fig-tick">
            {yFormat(tick)}
          </text>
        </g>
      ))}
      {xTicks.map((tick) => (
        <g key={`x-${tick}`}>
          <line x1={x(tick)} y1={top} x2={x(tick)} y2={top + height} className="fig-grid" />
          <text x={x(tick)} y={top + height + 14} textAnchor="middle" className="fig-tick">
            {xFormat(tick)}
          </text>
        </g>
      ))}
      <line x1={left} y1={top} x2={left} y2={top + height} className="fig-axis" />
      <line x1={left} y1={top + height} x2={left + width} y2={top + height} className="fig-axis" />
      <text x={left + width / 2} y={268} textAnchor="middle" className="fig-axis-title">
        {xTitle}
      </text>
      <text x={14} y={top + height / 2} textAnchor="middle" className="fig-axis-title" transform={`rotate(-90 14 ${top + height / 2})`}>
        {yTitle}
      </text>
      <g data-plot="true">{children}</g>
    </svg>
  );
}

function plotX(value: number, min: number, max: number): number {
  return 74 + ((value - min) / (max - min)) * 292;
}

function plotY(value: number, min: number, max: number): number {
  return 28 + 188 - ((value - min) / (max - min)) * 188;
}

function Callout({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="8" className="fig-callout" />
      <text x={x} y={y + 3.5} textAnchor="middle" className="fig-callout-num">
        {n}
      </text>
    </g>
  );
}

function StrokeDrawing({ discharge }: { discharge: boolean }) {
  const marker = discharge ? 'flow-discharge' : 'flow-suction';
  const plungerX = discharge ? 196 : 168;
  const rodEnd = discharge ? 132 : 112;
  const crossX = discharge ? 118 : 98;
  const suctionValveY = discharge ? 188 : 172;
  const dischargeValveY = discharge ? 62 : 78;
  return (
    <svg viewBox="0 0 440 304" role="img" aria-label={discharge ? 'Discharge stroke section' : 'Suction stroke section'}>
      <text x="220" y="18" textAnchor="middle" className="fig-label">
        {discharge ? 'Discharge stroke: plunger forward' : 'Suction stroke: plunger retracted'}
      </text>
      <rect x="16" y="96" width="132" height="100" className="fig-housing" />
      <circle cx="58" cy="146" r="24" className="fig-part" />
      <circle cx="58" cy="146" r="5" className="fig-solid" />
      <line x1="58" y1="146" x2={rodEnd} y2="146" className="fig-rod" />
      <rect x={crossX} y="128" width="30" height="36" className="fig-part" />
      <line x1="148" y1="112" x2="236" y2="112" className="fig-stay" />
      <line x1="148" y1="180" x2="236" y2="180" className="fig-stay" />
      <rect x="150" y="138" width="70" height="16" className="fig-rod-fill" />
      <rect x={plungerX} y="132" width="86" height="28" className="fig-plunger" />
      <rect x="236" y="88" width="168" height="128" className="fig-housing" />
      <rect x="226" y="128" width="20" height="36" className="fig-gland" />
      <rect x="276" y="136" width="92" height="20" className="fig-bore" />
      <rect x="292" y="36" width="56" height="16" className="fig-part" />
      <path d={`M320 52 V${dischargeValveY}`} className="fig-spring" />
      <rect x="300" y={dischargeValveY} width="40" height="12" className={discharge ? 'fig-valve-open' : 'fig-valve-shut'} />
      <polygon points="300,96 340,96 332,106 308,106" className="fig-seat" />
      <rect x="292" y="236" width="56" height="16" className="fig-part" />
      <path d={`M320 236 V${suctionValveY + 12}`} className="fig-spring" />
      <rect x="300" y={suctionValveY} width="40" height="12" className={discharge ? 'fig-valve-shut' : 'fig-valve-open'} />
      <polygon points="300,196 340,196 332,186 308,186" className="fig-seat" />
      <rect x="276" y="256" width="96" height="18" className="fig-manifold" />
      <path d="M348 56 H392" className="fig-hp" />
      <rect x="392" y="48" width="36" height="16" className="fig-part" />
      {discharge ? (
        <path d="M330 168 V70 H388" className="fig-flow" markerEnd={`url(#${marker})`} />
      ) : (
        <path d="M324 256 V204 H312" className="fig-flow" markerEnd={`url(#${marker})`} />
      )}
      <defs>
        <marker id={marker} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" className="fig-flow-head" />
        </marker>
      </defs>
      {!discharge ? (
        <>
          <Callout n={1} x={58} y={88} />
          <Callout n={2} x={92} y={128} />
          <Callout n={3} x={112} y={112} />
          <Callout n={4} x={168} y={124} />
          <Callout n={5} x={196} y={100} />
          <Callout n={6} x={188} y={176} />
          <Callout n={7} x={236} y={112} />
          <Callout n={8} x={392} y={100} />
          <Callout n={9} x={368} y={168} />
          <Callout n={10} x={268} y={214} />
          <Callout n={11} x={276} y={64} />
          <Callout n={12} x={248} y={268} />
          <Callout n={13} x={416} y={36} />
          <Callout n={14} x={360} y={244} />
        </>
      ) : null}
      <text x="82" y="214" textAnchor="middle" className="fig-small">
        Power end
      </text>
      <text x="348" y="228" textAnchor="middle" className="fig-small">
        Fluid end
      </text>
      <text x="220" y="296" textAnchor="middle" className="fig-small">
        {discharge ? 'Suction valve seated. Discharge valve lifted off its seat.' : 'Suction valve lifted off its seat. Discharge valve seated.'}
      </text>
    </svg>
  );
}

function Cutaway() {
  return (
    <div className="fig-strokes">
      <div>
        <StrokeDrawing discharge={false} />
      </div>
      <div>
        <StrokeDrawing discharge={true} />
      </div>
    </div>
  );
}

function PartsTable() {
  return (
    <div className="manual-figure-table">
      <table className="tbl manual-parts">
        <caption>Parts in Figure, with the job of each part and what a failure looks like</caption>
        <thead>
          <tr>
            <th>No.</th>
            <th>Part</th>
            <th>What it does, and what a failure looks like</th>
          </tr>
        </thead>
        <tbody>
          {PARTS.map((row) => (
            <tr key={row[0]}>
              <td>{row[0]}</td>
              <td>{row[1]}</td>
              <td>{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FluidPath() {
  const top = [
    { x: 12, label: 'Tanks' },
    { x: 92, label: 'Blender' },
    { x: 172, label: 'Suction' },
    { x: 252, label: 'Pump' },
    { x: 332, label: 'Check' },
  ];
  return (
    <svg viewBox="0 0 440 242" role="img" aria-label={COPY['fluid-path'].description}>
      <text x="16" y="28" className="fig-small">Low pressure, dashed</text>
      <text x="250" y="28" className="fig-small">High pressure, solid</text>
      <path d="M64 62 H92 M144 62 H172 M224 62 H252" className="fig-lp" />
      <path d="M304 62 H332" className="fig-hp" />
      <path d="M384 62 H412 V128 H384" className="fig-hp" />
      <path d="M332 128 H292" className="fig-hp" />
      {top.map((node) => (
        <g key={node.label}>
          <rect x={node.x} y="44" width="52" height="36" rx="3" className="fig-equip" />
          <text x={node.x + 26} y="66" textAnchor="middle" className="fig-small">{node.label}</text>
        </g>
      ))}
      <rect x="332" y="110" width="52" height="36" rx="3" className="fig-equip" />
      <text x="358" y="132" textAnchor="middle" className="fig-small">Missile</text>
      <rect x="240" y="110" width="52" height="36" rx="3" className="fig-equip" />
      <text x="266" y="132" textAnchor="middle" className="fig-small">Wellhead</text>
      <path d="M358 80 V110" className="fig-hp" />
      <path d="M278 80 V98 H250" className="fig-relief" />
      <text x="366" y="100" className="fig-small">Bleed-off</text>
      <text x="214" y="96" className="fig-small">Relief</text>
      <text x="220" y="188" textAnchor="middle" className="fig-small">Check valve stops well pressure from feeding back through a stopped pump.</text>
      <text x="220" y="206" textAnchor="middle" className="fig-small">Bleed-off and relief are shown in general. The site layout controls.</text>
      <text x="220" y="224" textAnchor="middle" className="fig-small">Stay clear while either side can still hold pressure.</text>
    </svg>
  );
}

function TracePanel({
  y,
  title,
  path,
  note,
  dash,
}: {
  y: number;
  title: string;
  path: string;
  note: string;
  dash?: boolean;
}) {
  return (
    <g transform={`translate(0 ${y})`}>
      <text x="8" y="14" className="fig-label">
        {title}
      </text>
      <line x1="128" y1="8" x2="128" y2="52" className="fig-axis" />
      <line x1="128" y1="52" x2="420" y2="52" className="fig-axis" />
      <line x1="128" y1="30" x2="420" y2="30" className="fig-grid" />
      <path d={path} className={dash ? 'fig-line-b' : 'fig-line-a'} transform="translate(128 0)" />
      <text x="8" y="68" className="fig-small">
        {note}
      </text>
    </g>
  );
}

function PressureTraces() {
  return (
    <svg viewBox="0 0 440 276" role="img" aria-label={COPY['pressure-traces'].description}>
      <TracePanel y={12} title="Normal" path="M8 28 C 36 22, 64 34, 92 28 S 140 22, 176 28 S 220 34, 250 28" note="Notice: steady band. Check first: nothing yet." />
      <TracePanel
        y={96}
        title="Losing prime"
        path="M8 20 C 50 22, 90 32, 130 40 S 200 48, 250 50"
        note="Notice: pressure falls and wanders. Check first: suction."
        dash
      />
      <TracePanel
        y={180}
        title="Washed valve"
        path="M8 26 L 36 26 L 46 44 L 60 26 L 100 26 L 110 44 L 124 26 L 164 26 L 174 44 L 188 26 L 228 26 L 238 44 L 250 26"
        note="Notice: a dip on each crank turn. Check first: that pump."
      />
      <text x="220" y="268" textAnchor="middle" className="fig-small">
        Time runs left to right. Pressure is relative.
      </text>
    </svg>
  );
}

function RodLoadChart() {
  const psiMax = FIGURE_ROD_PSI_MAX;
  const lbfMax = 320000;
  const styles = ['fig-line-a', 'fig-line-b', 'fig-line-c'];
  return (
    <ChartFrame
      label={COPY['rod-load-pressure'].description}
      xTicks={axisTicks(0, psiMax, 4000)}
      yTicks={axisTicks(0, lbfMax, 80000)}
      xMax={psiMax}
      yMax={lbfMax}
      xTitle="Treating pressure, psi"
      yTitle="Rod load, lbf"
    >
      <rect
        x={plotX(0, 0, psiMax)}
        y={plotY(lbfMax, 0, lbfMax)}
        width={292}
        height={plotY(ROD_RATING, 0, lbfMax) - plotY(lbfMax, 0, lbfMax)}
        className="fig-over"
      />
      <line
        x1={plotX(0, 0, psiMax)}
        y1={plotY(ROD_RATING, 0, lbfMax)}
        x2={plotX(psiMax, 0, psiMax)}
        y2={plotY(ROD_RATING, 0, lbfMax)}
        className="fig-limit"
      />
      <text x={plotX(200, 0, psiMax)} y={plotY(ROD_RATING, 0, lbfMax) - 6} className="fig-small">
        {formatTick(ROD_RATING)} lbf rating
      </text>
      <line
        x1={plotX(FLUID_PSI, 0, psiMax)}
        y1={plotY(0, 0, lbfMax)}
        x2={plotX(FLUID_PSI, 0, psiMax)}
        y2={plotY(lbfMax, 0, lbfMax)}
        className="fig-ceiling"
      />
      <text x={plotX(FLUID_PSI, 0, psiMax) - 4} y={plotY(300000, 0, lbfMax)} textAnchor="end" className="fig-small">
        Fluid end {formatTick(FLUID_PSI)}
      </text>
      {FIGURE_PLUNGER_BORES.map((bore, index) => {
        const series = rodLoadSeries(bore, psiMax, 16).map((point) => ({
          x: plotX(point.psi, 0, psiMax),
          y: plotY(point.lbf, 0, lbfMax),
        }));
        const cross = rodLoadPressurePsi(bore, ROD_RATING);
        return (
          <g key={bore}>
            <path d={linePath(series)} className={styles[index]} />
            {cross <= psiMax ? (
              <circle cx={plotX(cross, 0, psiMax)} cy={plotY(ROD_RATING, 0, lbfMax)} r="3.5" className="fig-point" />
            ) : null}
            <text x="378" y={plotY(bulletinRodLoadLbf(bore, psiMax), 0, lbfMax) + 4} className="fig-small">
              {bore.toFixed(1)} in
            </text>
          </g>
        );
      })}
      <text x={plotX(400, 0, psiMax)} y={plotY(300000, 0, lbfMax)} className="fig-small">
        Over rating
      </text>
      <text x={plotX(9000, 0, psiMax)} y={plotY(70000, 0, lbfMax)} className="fig-small">
        5.0 in at {formatTick(Math.round(rodLoadPressurePsi(5, ROD_RATING)))} psi
      </text>
      <text x={plotX(9000, 0, psiMax)} y={plotY(48000, 0, lbfMax)} className="fig-small">
        4.5 in at {formatTick(Math.round(rodLoadPressurePsi(4.5, ROD_RATING)))} psi
      </text>
      <text x={plotX(9000, 0, psiMax)} y={plotY(26000, 0, lbfMax)} className="fig-small">
        4.0 in: no cross on scale
      </text>
    </ChartFrame>
  );
}

function HhpChart() {
  const psiMin = 4000;
  const psiMax = 16000;
  const bpmMax = 28;
  const styles = ['fig-line-a', 'fig-line-b', 'fig-line-c'];
  const curve1800 = hhpCurvePoints(1800, psiMin, FLUID_PSI, 28);
  const area = [
    `${plotX(psiMin, psiMin, psiMax)},${plotY(bpmMax, 0, bpmMax)}`,
    ...curve1800.map((point) => `${plotX(point.psi, psiMin, psiMax)},${plotY(Math.min(point.bpm, bpmMax), 0, bpmMax)}`),
    `${plotX(FLUID_PSI, psiMin, psiMax)},${plotY(bpmMax, 0, bpmMax)}`,
  ].join(' ');
  return (
    <ChartFrame
      label={COPY['hhp-rate-limit'].description}
      xTicks={axisTicks(4000, 16000, 2000)}
      yTicks={axisTicks(0, 28, 4)}
      xMin={psiMin}
      xMax={psiMax}
      yMax={bpmMax}
      xTitle="Treating pressure, psi"
      yTitle="Rate, BPM"
    >
      <polygon points={area} className="fig-hhp-band" />
      <rect
        x={plotX(FLUID_PSI, psiMin, psiMax)}
        y={plotY(bpmMax, 0, bpmMax)}
        width={plotX(psiMax, psiMin, psiMax) - plotX(FLUID_PSI, psiMin, psiMax)}
        height={188}
        className="fig-over"
      />
      {FIGURE_HHP_EXAMPLES.map((hhp, index) => {
        const points = hhpCurvePoints(hhp, psiMin, psiMax, 32)
          .filter((point) => point.bpm <= bpmMax)
          .map((point) => ({ x: plotX(point.psi, psiMin, psiMax), y: plotY(point.bpm, 0, bpmMax) }));
        return (
          <g key={hhp}>
            <path d={linePath(points)} className={styles[index]} />
            <text x="378" y={48 + index * 14} className="fig-small">
              {formatTick(hhp)} HHP
            </text>
          </g>
        );
      })}
      <line
        x1={plotX(FLUID_PSI, psiMin, psiMax)}
        y1={plotY(0, 0, bpmMax)}
        x2={plotX(FLUID_PSI, psiMin, psiMax)}
        y2={plotY(bpmMax, 0, bpmMax)}
        className="fig-ceiling"
      />
      <line
        x1={plotX(ROD_PSI_45, psiMin, psiMax)}
        y1={plotY(0, 0, bpmMax)}
        x2={plotX(ROD_PSI_45, psiMin, psiMax)}
        y2={plotY(bpmMax, 0, bpmMax)}
        className="fig-limit"
      />
      <text x="378" y="96" className="fig-small">Fluid end</text>
      <text x="378" y="110" className="fig-small">{formatTick(FLUID_PSI)}</text>
      <text x="378" y="128" className="fig-small">Rod load</text>
      <text x="378" y="142" className="fig-small">{formatTick(Math.round(ROD_PSI_45))}</text>
      <circle cx={plotX(FIGURE_OPERATING_PSI, psiMin, psiMax)} cy={plotY(OPERATING_BPM, 0, bpmMax)} r="4" className="fig-point" />
      <text x={plotX(5200, psiMin, psiMax)} y={plotY(5.2, 0, bpmMax)} className="fig-small">
        {OPERATING_BPM.toFixed(2)} BPM, {formatTick(FIGURE_OPERATING_PSI)} psi
      </text>
      <text x={plotX(4200, psiMin, psiMax)} y={plotY(26.2, 0, bpmMax)} className="fig-small">
        Horsepower-limited
      </text>
      <text x={plotX(12320, psiMin, psiMax)} y={plotY(18, 0, bpmMax)} className="fig-small">
        Over pressure
      </text>
    </ChartFrame>
  );
}

function RippleChart() {
  const triplex = rippleSeries(3, 73);
  const quint = rippleSeries(5, 73);
  const triMean = rippleStats(3).mean;
  const quinMean = rippleStats(5).mean;
  const yMin = 70;
  const yMax = 120;
  const triPath = linePath(
    triplex.map((point) => ({ x: plotX(point.deg, 0, 360), y: plotY((100 * point.q) / triMean, yMin, yMax) })),
  );
  const quinPath = linePath(
    quint.map((point) => ({ x: plotX(point.deg, 0, 360), y: plotY((100 * point.q) / quinMean, yMin, yMax) })),
  );
  return (
    <ChartFrame
      label={COPY['flow-ripple'].description}
      xTicks={axisTicks(0, 360, 60)}
      yTicks={axisTicks(70, 120, 10)}
      xMax={360}
      yMin={yMin}
      yMax={yMax}
      xTitle="Crank angle, degrees"
      yTitle="Flow, % of average"
    >
      <line x1={plotX(0, 0, 360)} y1={plotY(100, yMin, yMax)} x2={plotX(360, 0, 360)} y2={plotY(100, yMin, yMax)} className="fig-ceiling" />
      <path d={triPath} className="fig-line-b" />
      <path d={quinPath} className="fig-line-a" />
      <text x={plotX(8, 0, 360)} y={plotY(116, yMin, yMax)} className="fig-small">
        Triplex, dashed
      </text>
      <text x={plotX(8, 0, 360)} y={plotY(112, yMin, yMax)} className="fig-small">
        Quintuplex, solid
      </text>
      <text x={plotX(168, 0, 360)} y={plotY(94, yMin, yMax)} className="fig-small">
        Average 100%
      </text>
    </ChartFrame>
  );
}

function RateSpeedChart() {
  const rpmMax = 250;
  const bpmMax = 20;
  const styles = ['fig-line-a', 'fig-line-b', 'fig-line-c'];
  return (
    <ChartFrame
      label={COPY['rate-vs-speed'].description}
      xTicks={axisTicks(0, 250, 50)}
      yTicks={axisTicks(0, 20, 4)}
      xMax={rpmMax}
      yMax={bpmMax}
      xTitle="Crank speed, rpm"
      yTitle="Rate, BPM"
    >
      {FIGURE_PLUNGER_BORES.map((bore, index) => {
        const series = axisTicks(0, rpmMax, 25).map((rpm) => ({
          x: plotX(rpm, 0, rpmMax),
          y: plotY(rateAtCrankRpm(rpm, 5, bore, 8), 0, bpmMax),
        }));
        return (
          <g key={bore}>
            <path d={linePath(series)} className={styles[index]} />
            <text x="378" y={plotY(rateAtCrankRpm(rpmMax, 5, bore, 8), 0, bpmMax) + 4} className="fig-small">
              {bore.toFixed(1)} in
            </text>
          </g>
        );
      })}
      <circle cx={plotX(180, 0, rpmMax)} cy={plotY(RATE_180, 0, bpmMax)} r="4" className="fig-point" />
      <text x={plotX(180, 0, rpmMax) - 8} y={plotY(RATE_180, 0, bpmMax) - 8} textAnchor="end" className="fig-small">
        180 rpm, {RATE_180.toFixed(1)} BPM
      </text>
    </ChartFrame>
  );
}

function FailureMap() {
  const marks = [
    ['A', 78, 'Packing: hot, leaking, or dry'],
    ['B', 108, 'Plunger: scored or tapered'],
    ['C', 168, 'Suction seat: washed'],
    ['D', 214, 'Discharge seat: washed or stuck'],
    ['E', 250, 'Bore intersection: crack or wash'],
    ['F', 292, 'Cover seal: weep'],
    ['G', 330, 'Stay rod: loose or broken'],
  ] as const;
  return (
    <div>
      <svg viewBox="0 0 400 210" role="img" aria-label={COPY['failure-map'].description}>
        <rect x="36" y="58" width="250" height="100" className="fig-housing" />
        <rect x="70" y="96" width="150" height="24" className="fig-bore" />
        <rect x="48" y="90" width="22" height="36" className="fig-gland" />
        <rect x="150" y="28" width="36" height="30" className="fig-part" />
        <rect x="150" y="158" width="36" height="30" className="fig-part" />
        <line x1="28" y1="48" x2="28" y2="168" className="fig-stay" />
        {marks.map(([letter, x]) => {
          const y = letter === 'D' ? 42 : letter === 'C' ? 174 : letter === 'G' ? 48 : letter === 'F' ? 108 : 108;
          const cx = letter === 'G' ? 28 : letter === 'D' ? 168 : letter === 'F' ? 286 : x;
          return (
            <g key={letter}>
              <circle cx={cx} cy={y} r="9" className="fig-callout" />
              <text x={cx} y={y + 4} textAnchor="middle" className="fig-callout-num">
                {letter}
              </text>
            </g>
          );
        })}
        <text x="160" y="200" textAnchor="middle" className="fig-small">
          Fluid end, after isolation and bleed
        </text>
      </svg>
      <ul className="manual-figure-legend">
        {marks.map(([letter, , text]) => (
          <li key={letter}>
            <strong>{letter}.</strong> {text}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RateFallingTree() {
  return (
    <svg viewBox="0 0 400 280" role="img" aria-label={COPY['rate-falling-tree'].description}>
      <rect x="90" y="8" width="220" height="32" rx="3" className="fig-equip" />
      <text x="200" y="28" textAnchor="middle" className="fig-small">
        Rate falling on one pump
      </text>
      <line x1="200" y1="40" x2="200" y2="56" className="fig-axis" />
      <rect x="70" y="56" width="260" height="36" rx="3" className="fig-equip" />
      <text x="200" y="78" textAnchor="middle" className="fig-small">
        Are other pumps on that manifold also down?
      </text>
      <line x1="120" y1="92" x2="80" y2="118" className="fig-axis" />
      <line x1="280" y1="92" x2="320" y2="118" className="fig-axis" />
      <rect x="8" y="118" width="150" height="52" rx="3" className="fig-equip" />
      <text x="83" y="138" textAnchor="middle" className="fig-small">
        Yes: check boost,
      </text>
      <text x="83" y="154" textAnchor="middle" className="fig-small">
        hose, tank, dampener
      </text>
      <rect x="242" y="118" width="150" height="52" rx="3" className="fig-equip" />
      <text x="317" y="138" textAnchor="middle" className="fig-small">
        No: compare that pump
      </text>
      <text x="317" y="154" textAnchor="middle" className="fig-small">
        with a sister pump
      </text>
      <line x1="317" y1="170" x2="317" y2="188" className="fig-axis" />
      <rect x="214" y="188" width="178" height="78" rx="3" className="fig-equip" />
      <text x="303" y="208" textAnchor="middle" className="fig-small">
        Speed on plan, rate low:
      </text>
      <text x="303" y="224" textAnchor="middle" className="fig-small">
        valve or packing slip
      </text>
      <text x="303" y="240" textAnchor="middle" className="fig-small">
        Knock: suction fill
      </text>
      <text x="303" y="256" textAnchor="middle" className="fig-small">
        Gland leak: packing
      </text>
    </svg>
  );
}

function GearChart() {
  const bpmMax = 16;
  const left = 48;
  const top = 18;
  const height = 168;
  const barW = 28;
  return (
    <svg viewBox="0 0 400 250" role="img" aria-label={COPY['gear-choice'].description}>
      {axisTicks(0, 16, 4).map((tick) => {
        const y = top + height - (tick / bpmMax) * height;
        return (
          <g key={tick}>
            <line x1={left} y1={y} x2="380" y2={y} className="fig-grid" />
            <text x={left - 6} y={y + 3.5} textAnchor="end" className="fig-tick">
              {formatTick(tick)}
            </text>
          </g>
        );
      })}
      <line x1={left} y1={top} x2={left} y2={top + height} className="fig-axis" />
      <line x1={left} y1={top + height} x2="380" y2={top + height} className="fig-axis" />
      {GEAR_ROWS.map((row, index) => {
        const x = left + 16 + index * 40;
        const h = (row.bpm / bpmMax) * height;
        const y = top + height - h;
        return (
          <g key={row.gear}>
            <rect x={x} y={y} width={barW} height={h} className={index === 5 ? 'fig-bar-on' : 'fig-bar'} />
            <text x={x + barW / 2} y={y - 4} textAnchor="middle" className="fig-tick">
              {row.bpm.toFixed(1)}
            </text>
            <text x={x + barW / 2} y={top + height + 14} textAnchor="middle" className="fig-tick">
              {row.gear}
            </text>
          </g>
        );
      })}
      <text x="214" y="228" textAnchor="middle" className="fig-axis-title">
        Gear
      </text>
      <text x="14" y="110" textAnchor="middle" className="fig-axis-title" transform="rotate(-90 14 110)">
        Rate, BPM
      </text>
      <text x="214" y="244" textAnchor="middle" className="fig-small">
        Gear 6 example: ratio 1.36, about {GEAR_ROWS[5]?.bpm.toFixed(2)} BPM
      </text>
    </svg>
  );
}

export function figureReaderText(id: BulletinFigureId, number = 1): string {
  const copy = COPY[id];
  const parts =
    id === 'pump-cutaway'
      ? PARTS.map((row) => `${row[0]} ${row[1]} ${row[2]}`).join(' ')
      : id === 'failure-map'
        ? 'A packing B plunger C suction seat D discharge seat E bore F cover G stay rod'
        : '';
  return `Figure ${number} ${copy.title} ${copy.caption} ${copy.assumptions} ${copy.description} ${parts}`;
}

export function BulletinFigure({ id, number = 1 }: { id: BulletinFigureId; number?: number }) {
  if (id === 'pump-cutaway') {
    return (
      <FigureShell id={id} number={number} extra={<PartsTable />}>
        <Cutaway />
      </FigureShell>
    );
  }
  if (id === 'fluid-path') return <FigureShell id={id} number={number}><FluidPath /></FigureShell>;
  if (id === 'pressure-traces') return <FigureShell id={id} number={number}><PressureTraces /></FigureShell>;
  if (id === 'rod-load-pressure') return <FigureShell id={id} number={number}><RodLoadChart /></FigureShell>;
  if (id === 'hhp-rate-limit') return <FigureShell id={id} number={number}><HhpChart /></FigureShell>;
  if (id === 'flow-ripple') return <FigureShell id={id} number={number}><RippleChart /></FigureShell>;
  if (id === 'rate-vs-speed') return <FigureShell id={id} number={number}><RateSpeedChart /></FigureShell>;
  if (id === 'failure-map') return <FigureShell id={id} number={number}><FailureMap /></FigureShell>;
  if (id === 'rate-falling-tree') return <FigureShell id={id} number={number}><RateFallingTree /></FigureShell>;
  return <FigureShell id={id} number={number}><GearChart /></FigureShell>;
}
