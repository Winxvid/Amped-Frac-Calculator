import type { ReactNode } from 'react';
import type { BulletinFigureId } from '../types';
import { F } from '../../../lib/formulas';
import { hoseVelocityFtS } from '../../hp/hoseCount';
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
  'hydrostatic-depth': {
    title: 'Hydrostatic pressure rises with depth and with density',
    caption: 'The marked point is the worked example: 8.60 lb/gal at 6,850 ft true vertical depth.',
    description: 'Hydrostatic pressure versus true vertical depth for two fluid densities.',
    assumptions: 'Hydrostatic psi = density × TVD × 0.05195. Hole size does not enter the calculation. Measured depth is not used.',
  },
  'capacity-length': {
    title: 'A larger inside diameter holds more barrels in the same length',
    caption: 'The marked point is 2.441 inch tubing, 6,400 ft, 37.04 barrels.',
    description: 'Pipe capacity versus length for two inside diameters.',
    assumptions: 'Capacity in barrels = ID² × 0.0009714 × length in feet. The constant matches the wellbore calculator. The 4.892 inch line is casing capacity, not the tubing example.',
  },
  'hhp-versus-rate': {
    title: 'At a fixed pressure, hydraulic horsepower rises with rate',
    caption: 'The marked point is 48 BPM at 7,600 psi, 8,941 HHP.',
    description: 'Hydraulic horsepower versus pump rate at two treating pressures.',
    assumptions: 'HHP = BPM × psi ÷ 40.8. These lines are calculated, not a fleet rating.',
  },
  'blender-flow': {
    title: 'Clean fluid enters the blender, and slurry leaves for the pumps',
    caption: 'Suction is the dashed path. Discharge slurry is the solid path. Sand and chemical join the fluid in the tub.',
    description: 'Process path through a blender, from the tanks to the high-pressure pumps.',
    assumptions: 'Layout sketch, not a pad drawing. Hose count, meter location, and additive injection points follow the unit on location.',
  },
  'hose-velocity': {
    title: 'The same rate moves faster in a smaller hose',
    caption: 'The marked point is one 4 inch hose at 10 BPM, 10.7 ft/s. The shaded band is above 16 ft/s.',
    description: 'Fluid velocity versus rate for one 4 inch, 6 inch, and 8 inch hose.',
    assumptions: 'Velocity uses the hose-count calculator. Suction rates on the card are 10, 22, and 40 BPM. Discharge rates are 15, 30, and 55 BPM. One hose is plotted; a job uses several hoses in parallel.',
  },
  'head-to-psi': {
    title: 'The same head makes more psi on a heavier fluid',
    caption: 'The marked point is 120 ft of head on 10.2 lb/gal slurry, 63.6 psi.',
    description: 'Discharge pressure versus fluid density at a constant 120 ft of head.',
    assumptions: 'Psi = density × head in feet × 0.05195. The pump curve is drawn in head. Sand and viscosity can cut the head the pump actually delivers.',
  },
  'parallel-series': {
    title: 'Parallel pumps add rate. Series pumps add head.',
    caption: 'Two equal pumps, each 500 gal/min at 120 ft of head. Parallel keeps 120 ft. Series keeps 500 gal/min.',
    description: 'Parallel and series centrifugal arrangements with the ideal rate and head.',
    assumptions: 'Ideal case with matched pumps and no manifold loss. Real series head is lower because of friction between the pumps. Case pressure limits still apply.',
  },
  'acid-dilution-water': {
    title: 'A lower target strength needs more dilution water',
    caption: 'The marked point is 750 gal of 28% acid cut to 20%, 342.4 gal of water.',
    description: 'Dilution water versus target hydrochloric acid strength.',
    assumptions: 'Water gal = raw gal × raw density × (raw% ÷ target% − 1) ÷ 8.34. Raw acid is 750 gal at 28% and 9.52 lb/gal. Always add acid to water.',
  },
  'acid-spot-volume': {
    title: 'Spot volume follows tubing capacity, not a guessed barrel count',
    caption: 'The marked point is 2.441 inch tubing, 8,200 ft, 47.46 barrels.',
    description: 'Tubing capacity versus length for spotting acid.',
    assumptions: 'Capacity in barrels = ID² × 0.0009714 × length in feet. The constant matches the wellbore calculator. Measured depth is used only when it is the length being filled.',
  },
  'slurry-yield-ppa': {
    title: 'Slurry yield rises as sand concentration rises',
    caption: 'The marked point is 2.5 lb/gal on sand with specific gravity 2.65, yield 1.113.',
    description: 'Slurry yield versus proppant concentration.',
    assumptions: 'AVF = 1 ÷ (SG × 8.33). Yield = 1 + PPA × AVF. Sand specific gravity is 2.65. Yield is gallons of slurry per gallon of clean fluid.',
  },
  'bucket-fill-time': {
    title: 'A higher clean rate fills the same catch faster',
    caption: 'The marked point is 5.00 gal at 40 BPM and 1.00 GPT, 178.6 seconds.',
    description: 'Bucket fill time versus clean rate for a 5 gallon catch at 1.00 GPT.',
    assumptions: 'Seconds = 60 × gallons ÷ (BPM × 0.042 × GPT). Efficiency on the card is 100. A real catch that finishes early means the pump is delivering more than the setpoint.',
  },
  'iron-union-match': {
    title: 'A wing union is safe only when size and figure both match',
    caption: 'Read the stamp on the nut and on the sub. A half that starts onto the wrong figure is still the wrong half.',
    description: 'Matched 2 inch Figure 1502 halves beside a mismatched Figure 602 half.',
    assumptions: 'Teaching sketch, not a shop drawing. Figure 1502 is 15,000 psi cold working pressure in standard service. Figure 602 is 6,000 psi. Older 2 inch 602 and 1002 halves can still start onto a 1502 nut.',
  },
  'iron-velocity-rate': {
    title: 'The same rate runs faster in a smaller treating line',
    caption: 'The marked point is 8 BPM in 2.0 inch iron, 34.3 ft/s. The shaded band is above 35 ft/s.',
    description: 'Fluid velocity versus rate for 2.0, 2.56, 3.0, and 4.0 inch treating iron.',
    assumptions: 'Velocity uses the iron-velocity calculator: barrels per minute times 5.6146, divided by 60, divided by the flow area. The 35 ft/s band is the course erosion limit for abrasive slurry in steel iron. Hose limits are a different rule.',
  },
  'iron-lines-split': {
    title: 'More rate needs more lines once each line is at its limit',
    caption: 'The marked point is 40 BPM on 3.0 inch iron, three lines, so each line stays at or under 18 BPM.',
    description: 'Lines required versus job rate when each 3.0 inch line is limited to 18 BPM.',
    assumptions: 'Line limit is 2 × ID × ID, the calculator rule of thumb, about 34.3 ft/s. Lines = the job rate divided by 18, rounded up. An uneven split can overload one line even when the line count looks right.',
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

const PLOT_LEFT = 58;
const PLOT_TOP = 14;
const PLOT_WIDTH = 312;
const PLOT_HEIGHT = 198;
const PLOT_RIGHT = PLOT_LEFT + PLOT_WIDTH;
const LABEL_X = PLOT_RIGHT + 8;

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
  const left = PLOT_LEFT;
  const top = PLOT_TOP;
  const width = PLOT_WIDTH;
  const height = PLOT_HEIGHT;
  const x = (value: number) => left + ((value - xMin) / (xMax - xMin)) * width;
  const y = (value: number) => top + height - ((value - yMin) / (yMax - yMin)) * height;
  return (
    <svg viewBox="0 0 500 244" role="img" aria-label={label} className="fig-chart">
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
      <text x={left + width / 2} y={236} textAnchor="middle" className="fig-axis-title">
        {xTitle}
      </text>
      <text x={12} y={top + height / 2} textAnchor="middle" className="fig-axis-title" transform={`rotate(-90 12 ${top + height / 2})`}>
        {yTitle}
      </text>
      <g data-plot="true">{children}</g>
    </svg>
  );
}

function plotX(value: number, min: number, max: number): number {
  return PLOT_LEFT + ((value - min) / (max - min)) * PLOT_WIDTH;
}

function plotY(value: number, min: number, max: number): number {
  return PLOT_TOP + PLOT_HEIGHT - ((value - min) / (max - min)) * PLOT_HEIGHT;
}

function CurveEnd({ y, text }: { y: number; text: string }) {
  return (
    <text x={LABEL_X} y={y + 3.5} className="fig-small">
      {text}
    </text>
  );
}

function PointLabel({
  px,
  py,
  text,
  side = 'right',
  below = false,
}: {
  px: number;
  py: number;
  text: string;
  side?: 'left' | 'right';
  below?: boolean;
}) {
  const dir = side === 'right' ? 1 : -1;
  const lx = px + dir * 14;
  const ly = below ? py + 22 : py - 12;
  return (
    <g>
      <line x1={px + dir * 5} y1={below ? py + 4 : py - 3} x2={lx} y2={below ? ly - 3 : ly + 3} className="fig-leader" />
      <text x={lx + dir * 3} y={ly} textAnchor={side === 'right' ? 'start' : 'end'} className="fig-small">
        {text}
      </text>
    </g>
  );
}

function Callout({ n, x, y, tx, ty }: { n: number | string; x: number; y: number; tx: number; ty: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={tx} y2={ty} className="fig-leader" />
      <circle cx={tx} cy={ty} r="2.2" className="fig-leader-dot" />
      <circle cx={x} cy={y} r="8" className="fig-callout" />
      <text x={x} y={y + 3.5} textAnchor="middle" className="fig-callout-num">
        {n}
      </text>
    </g>
  );
}

function Spring({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  const top = Math.min(y1, y2);
  const height = Math.abs(y2 - y1);
  const steps = 5;
  let d = `M${x} ${top}`;
  for (let i = 0; i < steps; i++) {
    const y = top + ((i + 0.5) * height) / steps;
    d += ` L${x + (i % 2 === 0 ? 5 : -5)} ${y}`;
  }
  d += ` L${x} ${top + height}`;
  return <path d={d} className="fig-spring" />;
}

function PumpSection({
  discharge,
  callouts,
  markers,
  markerId,
}: {
  discharge: boolean;
  callouts: boolean;
  markers?: boolean;
  markerId: string;
}) {
  const crankX = discharge ? 86 : 58;
  const crossX = discharge ? 136 : 104;
  const plungerLeft = discharge ? 228 : 176;
  const plungerRight = plungerLeft + 112;
  const suctionLift = discharge ? 0 : 16;
  const dischargeLift = discharge ? 16 : 0;
  const suctionValveY = 216 - suctionLift;
  const dischargeValveY = 106 - dischargeLift;
  return (
    <svg viewBox="0 0 560 372" role="img" aria-label={discharge ? 'Discharge stroke section' : 'Suction stroke section'}>
      <text x="280" y="18" textAnchor="middle" className="fig-label">
        {discharge ? 'Discharge stroke: plunger advanced into the bore' : 'Suction stroke: plunger retracted'}
      </text>
      <rect x="16" y="118" width="156" height="112" className="fig-housing" />
      <circle cx={crankX} cy="174" r="28" className="fig-part" />
      <circle cx={crankX} cy="174" r="6" className="fig-solid" />
      <circle cx={crankX + 22} cy="174" r="5" className="fig-solid" />
      <line x1={crankX + 22} y1="174" x2={crossX} y2="174" className="fig-rod" />
      <rect x={crossX} y="154" width="34" height="40" className="fig-part" />
      <line x1="172" y1="136" x2="248" y2="136" className="fig-stay" />
      <line x1="172" y1="212" x2="248" y2="212" className="fig-stay" />
      <rect x={crossX + 34} y="166" width={plungerLeft - (crossX + 34)} height="16" className="fig-rod-fill" />
      <rect x="248" y="78" width="196" height="196" className="fig-housing" />
      <rect x="236" y="156" width="28" height="36" className="fig-gland" />
      <rect x="248" y="160" width="18" height="28" className="fig-packing" />
      <rect x="266" y="158" width="150" height="32" className="fig-bore" />
      <rect x={plungerLeft} y="162" width={plungerRight - plungerLeft} height="24" className="fig-plunger" />
      <rect x="318" y="42" width="52" height="16" className="fig-part" />
      <Spring x={344} y1={58} y2={dischargeValveY} />
      <rect x="324" y={dischargeValveY} width="40" height="12" rx="1" className={discharge ? 'fig-valve-open' : 'fig-valve-shut'} />
      <polygon points="322,118 366,118 356,132 332,132" className="fig-seat" />
      <path d="M344 132 V158" className="fig-bore-line" />
      <rect x="318" y="292" width="52" height="16" className="fig-part" />
      <Spring x={344} y1={suctionValveY + 12} y2={292} />
      <rect x="324" y={suctionValveY} width="40" height="12" rx="1" className={discharge ? 'fig-valve-shut' : 'fig-valve-open'} />
      <polygon points="322,228 366,228 356,242 332,242" className="fig-seat" />
      <path d="M344 190 V228" className="fig-bore-line" />
      <rect x="300" y="312" width="96" height="22" className="fig-manifold" />
      <path d="M344 242 V312" className="fig-bore-line" />
      <rect x="444" y="86" width="18" height="56" className="fig-bore" />
      <path d="M366 100 H444" className="fig-bore-line" />
      {discharge ? (
        <path d="M318 174 H344 V112 H430" className="fig-flow" markerEnd={`url(#${markerId})`} />
      ) : (
        <path d="M348 323 V250 H344 V174 H300" className="fig-flow" markerEnd={`url(#${markerId})`} />
      )}
      <defs>
        <marker id={markerId} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 Z" className="fig-flow-head" />
        </marker>
      </defs>
      {callouts ? (
        <>
          <Callout n={1} x={36} y={96} tx={crankX} ty={174} />
          <Callout n={2} x={92} y={96} tx={(crankX + 22 + crossX) / 2} ty={174} />
          <Callout n={3} x={128} y={96} tx={crossX + 16} ty={174} />
          <Callout n={4} x={176} y={96} tx={168} ty={174} />
          <Callout n={5} x={168} y={268} tx={200} ty={212} />
          <Callout n={6} x={236} y={268} tx={214} ty={174} />
          <Callout n={7} x={214} y={132} tx={252} ty={174} />
          <Callout n={8} x={430} y={64} tx={430} ty={200} />
          <Callout n={9} x={408} y={250} tx={392} ty={174} />
          <Callout n={10} x={292} y={268} tx={344} ty={206} />
          <Callout n={11} x={292} y={64} tx={344} ty={112} />
          <Callout n={12} x={286} y={348} tx={348} ty={323} />
          <Callout n={13} x={500} y={64} tx={453} ty={100} />
          <Callout n={14} x={392} y={36} tx={344} ty={50} />
        </>
      ) : null}
      {markers ? (
        <>
          <Callout n="A" x={214} y={132} tx={257} ty={174} />
          <Callout n="B" x={250} y={268} tx={214} ty={174} />
          <Callout n="C" x={318} y={268} tx={344} ty={234} />
          <Callout n="D" x={292} y={64} tx={344} ty={124} />
          <Callout n="E" x={448} y={250} tx={392} ty={174} />
          <Callout n="F" x={400} y={36} tx={344} ty={50} />
          <Callout n="G" x={188} y={268} tx={210} ty={212} />
        </>
      ) : null}
      <text x="94" y="248" textAnchor="middle" className="fig-small">Power end</text>
      <text x="400" y="286" textAnchor="middle" className="fig-small">Fluid end</text>
      <text x="280" y="362" textAnchor="middle" className="fig-small">
        {discharge
          ? 'Suction valve seated. Discharge valve lifted. Flow leaves through the open discharge valve.'
          : 'Suction valve lifted. Discharge valve seated. Flow enters through the open suction valve.'}
      </text>
    </svg>
  );
}

function StrokeDrawing({ discharge }: { discharge: boolean }) {
  return <PumpSection discharge={discharge} callouts={!discharge} markerId={discharge ? 'flow-discharge' : 'flow-suction'} />;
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
  return (
    <svg viewBox="0 0 560 292" role="img" aria-label={COPY['fluid-path'].description}>
      <text x="16" y="18" className="fig-small">Low pressure, dashed</text>
      <text x="300" y="18" className="fig-small">High pressure, solid</text>
      <ellipse cx="46" cy="52" rx="24" ry="9" className="fig-equip" />
      <path d="M22 52 V88 Q46 100 70 88 V52" className="fig-equip" />
      <text x="46" y="118" textAnchor="middle" className="fig-small">Tanks</text>
      <path d="M70 74 H98" className="fig-lp" />
      <path d="M110 46 H154 L144 86 H120 Z" className="fig-equip" />
      <rect x="118" y="86" width="26" height="14" className="fig-equip" />
      <text x="132" y="118" textAnchor="middle" className="fig-small">Blender</text>
      <path d="M154 74 H184" className="fig-lp" />
      <rect x="184" y="66" width="58" height="16" rx="8" className="fig-equip" />
      <text x="213" y="104" textAnchor="middle" className="fig-small">Suction</text>
      <path d="M242 74 H268" className="fig-lp" />
      <rect x="268" y="52" width="38" height="44" className="fig-housing" />
      <rect x="306" y="60" width="30" height="28" className="fig-housing" />
      <circle cx="287" cy="74" r="8" className="fig-part" />
      <text x="302" y="132" textAnchor="middle" className="fig-small">Pump</text>
      <path d="M336 74 H364" className="fig-hp" />
      <polygon points="364,62 364,86 388,74" className="fig-equip" />
      <line x1="388" y1="60" x2="388" y2="88" className="fig-axis" />
      <text x="376" y="108" textAnchor="middle" className="fig-small">Check</text>
      <path d="M388 74 H470 V168 H430" className="fig-hp" />
      <rect x="348" y="160" width="82" height="16" rx="8" className="fig-equip" />
      <text x="389" y="196" textAnchor="middle" className="fig-small">Missile</text>
      <path d="M348 168 H254" className="fig-hp" />
      <rect x="236" y="150" width="18" height="40" className="fig-equip" />
      <path d="M226 150 H264 L256 132 H234 Z" className="fig-equip" />
      <rect x="242" y="190" width="6" height="16" className="fig-equip" />
      <text x="245" y="222" textAnchor="middle" className="fig-small">Wellhead</text>
      <path d="M430 74 V96" className="fig-hp" />
      <text x="478" y="108" className="fig-small">Bleed-off</text>
      <path d="M302 96 V118" className="fig-relief" />
      <text x="318" y="114" className="fig-small">Relief</text>
      <text x="280" y="248" textAnchor="middle" className="fig-small">The check valve stops well pressure from feeding back through a stopped pump.</text>
      <text x="280" y="266" textAnchor="middle" className="fig-small">Bleed-off and relief are shown in general. The site layout controls.</text>
      <text x="280" y="284" textAnchor="middle" className="fig-small">Stay clear while either side can still hold pressure.</text>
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
        width={PLOT_WIDTH}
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
      <text x={plotX(FLUID_PSI, 0, psiMax) - 6} y={plotY(280000, 0, lbfMax)} textAnchor="end" className="fig-small">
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
            <CurveEnd y={plotY(Math.min(bulletinRodLoadLbf(bore, psiMax), lbfMax), 0, lbfMax)} text={`${bore.toFixed(1)} in`} />
          </g>
        );
      })}
      <text x={plotX(800, 0, psiMax)} y={plotY(300000, 0, lbfMax)} className="fig-small">
        Over rating
      </text>
      {FIGURE_PLUNGER_BORES.map((bore) => {
        const cross = rodLoadPressurePsi(bore, ROD_RATING);
        if (cross > psiMax) return null;
        return (
          <PointLabel
            key={`cross-${bore}`}
            px={plotX(cross, 0, psiMax)}
            py={plotY(ROD_RATING, 0, lbfMax)}
            text={`${bore.toFixed(1)} in, ${formatTick(Math.round(cross))} psi`}
            side="left"
            below={bore === 4.5}
          />
        );
      })}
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
        height={PLOT_HEIGHT}
        className="fig-over"
      />
      {FIGURE_HHP_EXAMPLES.map((hhp, index) => {
        const points = hhpCurvePoints(hhp, psiMin, psiMax, 32)
          .filter((point) => point.bpm <= bpmMax)
          .map((point) => ({ x: plotX(point.psi, psiMin, psiMax), y: plotY(point.bpm, 0, bpmMax) }));
        return (
          <g key={hhp}>
            <path d={linePath(points)} className={styles[index]} />
            <CurveEnd y={plotY(4.6 + index * 2.2, 0, bpmMax)} text={`${formatTick(hhp)} HHP`} />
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
      <circle cx={plotX(FIGURE_OPERATING_PSI, psiMin, psiMax)} cy={plotY(OPERATING_BPM, 0, bpmMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(FIGURE_OPERATING_PSI, psiMin, psiMax)}
        py={plotY(OPERATING_BPM, 0, bpmMax)}
        text={`${OPERATING_BPM.toFixed(2)} BPM, ${formatTick(FIGURE_OPERATING_PSI)} psi`}
        side="left"
      />
      <text x={plotX(4300, psiMin, psiMax)} y={plotY(26.4, 0, bpmMax)} className="fig-small">
        Horsepower-limited
      </text>
      <text x={plotX(12600, psiMin, psiMax)} y={plotY(2.4, 0, bpmMax)} className="fig-small">
        Over pressure
      </text>
      <text x={plotX(FLUID_PSI, psiMin, psiMax) - 4} y={plotY(22, 0, bpmMax)} textAnchor="end" className="fig-small">
        Fluid end {formatTick(FLUID_PSI)}
      </text>
      <text x={plotX(ROD_PSI_45, psiMin, psiMax) + 4} y={plotY(14.5, 0, bpmMax)} className="fig-small">
        Rod load {formatTick(Math.round(ROD_PSI_45))}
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
      <CurveEnd y={plotY((100 * (triplex.at(-1)?.q ?? triMean)) / triMean, yMin, yMax)} text="Triplex" />
      <CurveEnd y={plotY((100 * (quint.at(-1)?.q ?? quinMean)) / quinMean, yMin, yMax) + 12} text="Quintuplex" />
      <CurveEnd y={plotY(100, yMin, yMax) - 12} text="Average 100%" />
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
            <CurveEnd y={plotY(rateAtCrankRpm(rpmMax, 5, bore, 8), 0, bpmMax)} text={`${bore.toFixed(1)} in`} />
          </g>
        );
      })}
      <circle cx={plotX(180, 0, rpmMax)} cy={plotY(RATE_180, 0, bpmMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(180, 0, rpmMax)}
        py={plotY(RATE_180, 0, bpmMax)}
        text={`180 rpm, ${RATE_180.toFixed(1)} BPM`}
        side="left"
      />
    </ChartFrame>
  );
}

function FailureMap() {
  const marks = [
    ['A', 'Packing: hot, leaking, or dry'],
    ['B', 'Plunger: scored or tapered'],
    ['C', 'Suction seat: washed'],
    ['D', 'Discharge seat: washed or stuck'],
    ['E', 'Bore intersection: crack or wash'],
    ['F', 'Cover seal: weep'],
    ['G', 'Stay rod: loose or broken'],
  ] as const;
  return (
    <div>
      <div className="fig-failure-map">
        <PumpSection discharge={false} callouts={false} markers markerId="flow-failure" />
      </div>
      <ul className="manual-figure-legend">
        {marks.map(([letter, text]) => (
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

function HydroChart() {
  const tvdMax = 10000;
  const psiMax = 6000;
  const examplePsi = 8.6 * 6850 * 0.05195;
  const series = (dens: number) =>
    axisTicks(0, tvdMax, 1000).map((tvd) => ({
      x: plotX(tvd, 0, tvdMax),
      y: plotY(dens * tvd * 0.05195, 0, psiMax),
    }));
  return (
    <ChartFrame
      label={COPY['hydrostatic-depth'].description}
      xTicks={axisTicks(0, tvdMax, 2000)}
      yTicks={axisTicks(0, psiMax, 1000)}
      xMax={tvdMax}
      yMax={psiMax}
      xTitle="True vertical depth, ft"
      yTitle="Hydrostatic, psi"
    >
      <path d={linePath(series(8.6))} className="fig-line-a" />
      <path d={linePath(series(10.2))} className="fig-line-b" />
      <CurveEnd y={plotY(8.6 * tvdMax * 0.05195, 0, psiMax)} text="8.60 lb/gal" />
      <CurveEnd y={plotY(10.2 * tvdMax * 0.05195, 0, psiMax)} text="10.2 lb/gal" />
      <circle cx={plotX(6850, 0, tvdMax)} cy={plotY(examplePsi, 0, psiMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(6850, 0, tvdMax)}
        py={plotY(examplePsi, 0, psiMax)}
        text={`6,850 ft, ${formatTick(Math.round(examplePsi))} psi`}
        side="left"
        below
      />
    </ChartFrame>
  );
}

function CapacityChart() {
  const lenMax = 10000;
  const bblMax = 240;
  const example = 2.441 * 2.441 * 0.0009714 * 6400;
  const series = (id: number) =>
    axisTicks(0, lenMax, 1000).map((len) => ({
      x: plotX(len, 0, lenMax),
      y: plotY(id * id * 0.0009714 * len, 0, bblMax),
    }));
  return (
    <ChartFrame
      label={COPY['capacity-length'].description}
      xTicks={axisTicks(0, lenMax, 2000)}
      yTicks={axisTicks(0, bblMax, 40)}
      xMax={lenMax}
      yMax={bblMax}
      xTitle="Length, ft"
      yTitle="Capacity, bbl"
    >
      <path d={linePath(series(2.441))} className="fig-line-a" />
      <path d={linePath(series(4.892))} className="fig-line-b" />
      <CurveEnd y={plotY(2.441 * 2.441 * 0.0009714 * lenMax, 0, bblMax)} text="2.441 in" />
      <CurveEnd y={plotY(Math.min(4.892 * 4.892 * 0.0009714 * lenMax, bblMax), 0, bblMax)} text="4.892 in" />
      <circle cx={plotX(6400, 0, lenMax)} cy={plotY(example, 0, bblMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(6400, 0, lenMax)}
        py={plotY(example, 0, bblMax)}
        text={`6,400 ft, ${example.toFixed(2)} bbl`}
        side="left"
      />
    </ChartFrame>
  );
}

function HhpRateChart() {
  const bpmMax = 80;
  const hhpMax = 20000;
  const example = (48 * 7600) / 40.8;
  const series = (psi: number) =>
    axisTicks(0, bpmMax, 10).map((bpm) => ({
      x: plotX(bpm, 0, bpmMax),
      y: plotY((bpm * psi) / 40.8, 0, hhpMax),
    }));
  return (
    <ChartFrame
      label={COPY['hhp-versus-rate'].description}
      xTicks={axisTicks(0, bpmMax, 20)}
      yTicks={axisTicks(0, hhpMax, 4000)}
      xMax={bpmMax}
      yMax={hhpMax}
      xTitle="Rate, BPM"
      yTitle="Hydraulic horsepower"
    >
      <path d={linePath(series(7600))} className="fig-line-a" />
      <path d={linePath(series(5200))} className="fig-line-b" />
      <CurveEnd y={plotY((bpmMax * 7600) / 40.8, 0, hhpMax)} text="7,600 psi" />
      <CurveEnd y={plotY((bpmMax * 5200) / 40.8, 0, hhpMax)} text="5,200 psi" />
      <circle cx={plotX(48, 0, bpmMax)} cy={plotY(example, 0, hhpMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(48, 0, bpmMax)}
        py={plotY(example, 0, hhpMax)}
        text={`48 BPM, ${formatTick(Math.round(example))} HHP`}
        side="left"
      />
    </ChartFrame>
  );
}

function BlenderFlow() {
  return (
    <svg viewBox="0 0 620 280" role="img" aria-label={COPY['blender-flow'].description}>
      <ellipse cx="52" cy="118" rx="28" ry="11" className="fig-equip" />
      <path d="M24 118 V168 Q52 184 80 168 V118" className="fig-equip" />
      <text x="52" y="204" textAnchor="middle" className="fig-small">
        Tanks
      </text>
      <path d="M80 146 H128" className="fig-lp" />
      <text x="104" y="136" textAnchor="middle" className="fig-small">
        Suction
      </text>
      <rect x="128" y="96" width="196" height="108" rx="8" className="fig-housing" />
      <text x="156" y="88" textAnchor="middle" className="fig-small">
        Blender
      </text>
      <path d="M168 128 H248 V176 H168 Z" className="fig-equip" />
      <line x1="208" y1="136" x2="208" y2="168" className="fig-rod" />
      <line x1="190" y1="162" x2="226" y2="162" className="fig-rod" />
      <text x="208" y="196" textAnchor="middle" className="fig-small">
        Tub
      </text>
      <path d="M268 24 H328 L316 54 H280 Z" className="fig-equip" />
      <path d="M298 54 V148 H248" className="fig-rod" />
      <text x="338" y="40" className="fig-small">
        Sand screw
      </text>
      <rect x="300" y="214" width="62" height="28" rx="3" className="fig-equip" />
      <path d="M300 228 H248 V176" className="fig-lp" />
      <text x="372" y="232" className="fig-small">
        Chemical
      </text>
      <path d="M324 150 H368" className="fig-hp" />
      <circle cx="392" cy="150" r="18" className="fig-equip" />
      <path d="M392 132 V168 M374 150 H410" className="fig-rod" />
      <text x="392" y="186" textAnchor="middle" className="fig-small">
        Meter
      </text>
      <path d="M410 150 H456" className="fig-hp" />
      <circle cx="492" cy="150" r="26" className="fig-equip" />
      <path d="M492 124 V150 H518" className="fig-rod" />
      <rect x="518" y="138" width="36" height="24" className="fig-housing" />
      <text x="510" y="196" textAnchor="middle" className="fig-small">
        Pumps
      </text>
      <text x="310" y="262" textAnchor="middle" className="fig-small">
        Stay clear of the tub, the screws, and any hose that can still hold pressure.
      </text>
    </svg>
  );
}

function HoseVelocityChart() {
  const bpmMax = 60;
  const velMax = 24;
  const example = hoseVelocityFtS(10, 4);
  const series = (id: number) =>
    axisTicks(0, bpmMax, 5).map((bpm) => ({
      x: plotX(bpm, 0, bpmMax),
      y: plotY(hoseVelocityFtS(bpm, id), 0, velMax),
    }));
  return (
    <ChartFrame
      label={COPY['hose-velocity'].description}
      xTicks={axisTicks(0, bpmMax, 10)}
      yTicks={axisTicks(0, velMax, 4)}
      xMax={bpmMax}
      yMax={velMax}
      xTitle="Rate in one hose, BPM"
      yTitle="Velocity, ft/s"
    >
      <rect
        x={plotX(0, 0, bpmMax)}
        y={plotY(velMax, 0, velMax)}
        width={PLOT_WIDTH}
        height={plotY(16, 0, velMax) - plotY(velMax, 0, velMax)}
        className="fig-over"
      />
      <defs>
        <clipPath id="hose-velocity-clip">
          <rect x={PLOT_LEFT} y={PLOT_TOP} width={PLOT_WIDTH} height={PLOT_HEIGHT} />
        </clipPath>
      </defs>
      <g clipPath="url(#hose-velocity-clip)">
        <path d={linePath(series(4))} className="fig-line-a" />
        <path d={linePath(series(6))} className="fig-line-b" />
        <path d={linePath(series(8))} className="fig-line-a" strokeDasharray="2 3" />
      </g>
      <CurveEnd y={PLOT_TOP + 2} text="4 in" />
      <CurveEnd y={PLOT_TOP + 16} text="6 in" />
      <CurveEnd y={plotY(hoseVelocityFtS(bpmMax, 8), 0, velMax)} text="8 in" />
      <text x={plotX(8, 0, bpmMax)} y={plotY(21.2, 0, velMax)} className="fig-small">
        Above 16 ft/s
      </text>
      <circle cx={plotX(10, 0, bpmMax)} cy={plotY(example, 0, velMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(10, 0, bpmMax)}
        py={plotY(example, 0, velMax)}
        text={`10 BPM, ${example.toFixed(1)} ft/s`}
      />
    </ChartFrame>
  );
}

function HeadToPsiChart() {
  const densMin = 8;
  const densMax = 12;
  const psiMax = 80;
  const headFt = 120;
  const example = 10.2 * headFt * 0.05195;
  const series = axisTicks(densMin, densMax, 0.5).map((dens) => ({
    x: plotX(dens, densMin, densMax),
    y: plotY(dens * headFt * 0.05195, 0, psiMax),
  }));
  return (
    <ChartFrame
      label={COPY['head-to-psi'].description}
      xTicks={axisTicks(densMin, densMax, 1)}
      yTicks={axisTicks(0, psiMax, 20)}
      xMin={densMin}
      xMax={densMax}
      yMax={psiMax}
      xTitle="Fluid density, lb/gal"
      yTitle="Pressure at 120 ft head, psi"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(densMax * headFt * 0.05195, 0, psiMax)} text="120 ft head" />
      <circle cx={plotX(10.2, densMin, densMax)} cy={plotY(example, 0, psiMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(10.2, densMin, densMax)}
        py={plotY(example, 0, psiMax)}
        text={`10.2 lb/gal, ${example.toFixed(1)} psi`}
        side="left"
      />
    </ChartFrame>
  );
}

function Volute({ x, y, tag }: { x: number; y: number; tag: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="22" className="fig-equip" />
      <path d={`M${x - 8} ${y + 6} L${x} ${y - 8} L${x + 8} ${y + 6}`} className="fig-rod" />
      <text x={x} y={y + 36} textAnchor="middle" className="fig-small">
        {tag}
      </text>
    </g>
  );
}

function ParallelSeries() {
  return (
    <svg viewBox="0 0 620 250" role="img" aria-label={COPY['parallel-series'].description}>
      <text x="150" y="22" textAnchor="middle" className="fig-label">
        Parallel
      </text>
      <path d="M28 78 H56" className="fig-hp" />
      <path d="M28 158 H56" className="fig-hp" />
      <Volute x={78} y={78} tag="A" />
      <Volute x={78} y={158} tag="B" />
      <path d="M100 78 H148 V118 H196" className="fig-hp" />
      <path d="M100 158 H148 V118" className="fig-hp" />
      <text x="206" y="112" className="fig-small">
        1,000 gal/min
      </text>
      <text x="206" y="128" className="fig-small">
        120 ft head
      </text>
      <text x="450" y="22" textAnchor="middle" className="fig-label">
        Series
      </text>
      <path d="M318 118 H338" className="fig-hp" />
      <Volute x={360} y={118} tag="A" />
      <path d="M382 118 H438" className="fig-hp" />
      <Volute x={460} y={118} tag="B" />
      <path d="M482 118 H530" className="fig-hp" />
      <text x="450" y="172" textAnchor="middle" className="fig-small">
        500 gal/min
      </text>
      <text x="450" y="188" textAnchor="middle" className="fig-small">
        240 ft head, ideal
      </text>
      <text x="310" y="224" textAnchor="middle" className="fig-small">
        Match the pumps. A weak pump in parallel can be pushed backward.
      </text>
      <text x="310" y="242" textAnchor="middle" className="fig-small">
        In series, the second case sees the first pump's discharge pressure.
      </text>
    </svg>
  );
}

function BucketFillChart() {
  const bpmMax = 80;
  const secMax = 800;
  const example = (60 * 5) / (40 * 0.042 * 1);
  const series = axisTicks(10, bpmMax, 5).map((bpm) => ({
    x: plotX(bpm, 0, bpmMax),
    y: plotY((60 * 5) / (bpm * 0.042 * 1), 0, secMax),
  }));
  return (
    <ChartFrame
      label={COPY['bucket-fill-time'].description}
      xTicks={axisTicks(0, bpmMax, 20)}
      yTicks={axisTicks(0, secMax, 200)}
      xMax={bpmMax}
      yMax={secMax}
      xTitle="Clean rate, BPM"
      yTitle="Fill time, seconds"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <circle cx={plotX(40, 0, bpmMax)} cy={plotY(example, 0, secMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(40, 0, bpmMax)}
        py={plotY(example, 0, secMax)}
        text={`40 BPM, ${example.toFixed(1)} s`}
      />
      <CurveEnd y={plotY((60 * 5) / (bpmMax * 0.042 * 1), 0, secMax)} text="1.00 GPT" />
    </ChartFrame>
  );
}

function AcidDilutionChart() {
  const pctMin = 8;
  const pctMax = 28;
  const waterMax = 2400;
  const rawGal = 750;
  const rawPct = 28;
  const dens = 9.52;
  const waterAt = (target: number) => (rawGal * dens * (rawPct / target - 1)) / 8.34;
  const example = waterAt(20);
  const series = axisTicks(8, 28, 2).map((target) => ({
    x: plotX(target, pctMin, pctMax),
    y: plotY(waterAt(target), 0, waterMax),
  }));
  return (
    <ChartFrame
      label={COPY['acid-dilution-water'].description}
      xTicks={axisTicks(8, 28, 4)}
      yTicks={axisTicks(0, waterMax, 600)}
      xMin={pctMin}
      xMax={pctMax}
      yMax={waterMax}
      xTitle="Target HCl, percent"
      yTitle="Water to add, gal"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(0, 0, waterMax) - 10} text="28% raw" />
      <circle cx={plotX(20, pctMin, pctMax)} cy={plotY(example, 0, waterMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(20, pctMin, pctMax)}
        py={plotY(example, 0, waterMax)}
        text={`20%, ${example.toFixed(1)} gal`}
        side="left"
        below
      />
    </ChartFrame>
  );
}

function AcidSpotChart() {
  const lenMax = 12000;
  const bblMax = 80;
  const id = 2.441;
  const example = id * id * 0.0009714 * 8200;
  const series = axisTicks(0, lenMax, 1000).map((len) => ({
    x: plotX(len, 0, lenMax),
    y: plotY(id * id * 0.0009714 * len, 0, bblMax),
  }));
  return (
    <ChartFrame
      label={COPY['acid-spot-volume'].description}
      xTicks={axisTicks(0, lenMax, 2000)}
      yTicks={axisTicks(0, bblMax, 20)}
      xMax={lenMax}
      yMax={bblMax}
      xTitle="Tubing length, ft"
      yTitle="Capacity, bbl"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(id * id * 0.0009714 * lenMax, 0, bblMax)} text="2.441 in" />
      <circle cx={plotX(8200, 0, lenMax)} cy={plotY(example, 0, bblMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(8200, 0, lenMax)}
        py={plotY(example, 0, bblMax)}
        text={`8,200 ft, ${example.toFixed(2)} bbl`}
        side="left"
      />
    </ChartFrame>
  );
}

function IronUnionMatch() {
  return (
    <svg viewBox="0 0 500 244" role="img" aria-label={COPY['iron-union-match'].description} className="fig-chart">
      <text x="118" y="22" textAnchor="middle" className="fig-label">
        Matched 2 in 1502
      </text>
      <rect x="28" y="78" width="54" height="36" rx="3" className="fig-equip" />
      <text x="55" y="100" textAnchor="middle" className="fig-small">
        Male
      </text>
      <rect x="82" y="70" width="28" height="52" rx="2" className="fig-housing" />
      <text x="96" y="100" textAnchor="middle" className="fig-small">
        Nut
      </text>
      <rect x="110" y="78" width="70" height="36" rx="3" className="fig-equip" />
      <text x="145" y="100" textAnchor="middle" className="fig-small">
        Female
      </text>
      <text x="55" y="132" textAnchor="middle" className="fig-small">
        2 in 1502
      </text>
      <text x="145" y="132" textAnchor="middle" className="fig-small">
        2 in 1502
      </text>
      <text x="118" y="158" textAnchor="middle" className="fig-small">
        15,000 psi
      </text>
      <text x="360" y="22" textAnchor="middle" className="fig-label">
        Mismatched halves
      </text>
      <rect x="268" y="78" width="54" height="36" rx="3" className="fig-equip" />
      <text x="295" y="100" textAnchor="middle" className="fig-small">
        Male
      </text>
      <rect x="322" y="70" width="28" height="52" rx="2" className="fig-housing" />
      <text x="336" y="100" textAnchor="middle" className="fig-small">
        Nut
      </text>
      <rect x="350" y="78" width="70" height="36" rx="3" className="fig-equip" />
      <text x="385" y="100" textAnchor="middle" className="fig-small">
        Female
      </text>
      <text x="295" y="132" textAnchor="middle" className="fig-small">
        2 in 602
      </text>
      <text x="385" y="132" textAnchor="middle" className="fig-small">
        2 in 1502
      </text>
      <text x="348" y="158" textAnchor="middle" className="fig-small">
        Do not make up
      </text>
      <text x="250" y="196" textAnchor="middle" className="fig-small">
        Size and figure are stamped on the nut or the sub. Both halves must match.
      </text>
      <text x="250" y="216" textAnchor="middle" className="fig-small">
        A 602 half is 6,000 psi. A 1502 half is 15,000 psi. The lower stamp governs.
      </text>
    </svg>
  );
}

function IronVelocityChart() {
  const bpmMax = 36;
  const velMax = 70;
  const ids = [2, 2.56, 3, 4] as const;
  const styles = ['fig-line-a', 'fig-line-b', 'fig-line-c', 'fig-line-a'];
  const example = F.ironVel(8, 2);
  const series = (id: number) =>
    axisTicks(0, bpmMax, 2).map((bpm) => ({
      x: plotX(bpm, 0, bpmMax),
      y: plotY(Math.min(F.ironVel(bpm, id), velMax), 0, velMax),
    }));
  return (
    <ChartFrame
      label={COPY['iron-velocity-rate'].description}
      xTicks={axisTicks(0, bpmMax, 6)}
      yTicks={axisTicks(0, velMax, 10)}
      xMax={bpmMax}
      yMax={velMax}
      xTitle="Rate in one line, BPM"
      yTitle="Velocity, ft/s"
    >
      <rect
        x={plotX(0, 0, bpmMax)}
        y={plotY(velMax, 0, velMax)}
        width={PLOT_WIDTH}
        height={plotY(35, 0, velMax) - plotY(velMax, 0, velMax)}
        className="fig-over"
      />
      <defs>
        <clipPath id="iron-velocity-clip">
          <rect x={PLOT_LEFT} y={PLOT_TOP} width={PLOT_WIDTH} height={PLOT_HEIGHT} />
        </clipPath>
      </defs>
      <g clipPath="url(#iron-velocity-clip)">
        {ids.map((id, index) => (
          <path
            key={id}
            d={linePath(series(id))}
            className={styles[index]}
            strokeDasharray={id === 4 ? '2 3' : undefined}
          />
        ))}
      </g>
      <CurveEnd y={PLOT_TOP + 2} text="2.0 in" />
      <CurveEnd y={PLOT_TOP + 16} text="2.56 in" />
      <CurveEnd y={plotY(F.ironVel(bpmMax, 3), 0, velMax)} text="3.0 in" />
      <CurveEnd y={plotY(F.ironVel(bpmMax, 4), 0, velMax)} text="4.0 in" />
      <text x={plotX(1.2, 0, bpmMax)} y={plotY(62, 0, velMax)} className="fig-small">
        Above 35 ft/s
      </text>
      <circle cx={plotX(8, 0, bpmMax)} cy={plotY(example, 0, velMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(8, 0, bpmMax)}
        py={plotY(example, 0, velMax)}
        text={`8 BPM, ${example.toFixed(1)} ft/s`}
        below
      />
    </ChartFrame>
  );
}

function IronLinesChart() {
  const bpmMax = 72;
  const lineMax = 5;
  const limit = 18;
  const linesAt = (bpm: number) => Math.max(1, Math.ceil(bpm / limit));
  const steps: Array<{ x: number; y: number }> = [];
  for (let bpm = 0; bpm <= bpmMax; bpm += 1) {
    const lines = linesAt(Math.max(bpm, 0.01));
    const y = plotY(lines, 0, lineMax);
    const x = plotX(bpm, 0, bpmMax);
    if (steps.length === 0) steps.push({ x, y });
    else {
      steps.push({ x, y: steps[steps.length - 1].y });
      steps.push({ x, y });
    }
  }
  const exampleLines = linesAt(40);
  return (
    <ChartFrame
      label={COPY['iron-lines-split'].description}
      xTicks={axisTicks(0, bpmMax, 12)}
      yTicks={axisTicks(0, lineMax, 1)}
      xMax={bpmMax}
      yMax={lineMax}
      xTitle="Job rate, BPM"
      yTitle="3.0 in lines"
    >
      <path d={linePath(steps)} className="fig-line-a" />
      <CurveEnd y={plotY(linesAt(bpmMax), 0, lineMax)} text="18 BPM each" />
      <circle cx={plotX(40, 0, bpmMax)} cy={plotY(exampleLines, 0, lineMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(40, 0, bpmMax)}
        py={plotY(exampleLines, 0, lineMax)}
        text="40 BPM, 3 lines"
        side="left"
      />
    </ChartFrame>
  );
}

function SlurryYieldChart() {
  const ppaMax = 6;
  const yieldMax = 1.4;
  const avf = 1 / (2.65 * 8.33);
  const example = 1 + 2.5 * avf;
  const series = axisTicks(0, ppaMax, 0.5).map((ppa) => ({
    x: plotX(ppa, 0, ppaMax),
    y: plotY(1 + ppa * avf, 1, yieldMax),
  }));
  return (
    <ChartFrame
      label={COPY['slurry-yield-ppa'].description}
      xTicks={axisTicks(0, ppaMax, 1)}
      yTicks={[1, 1.1, 1.2, 1.3, 1.4]}
      xMax={ppaMax}
      yMin={1}
      yMax={yieldMax}
      xTitle="Sand concentration, lb/gal clean"
      yTitle="Slurry yield"
      yFormat={(value) => value.toFixed(1)}
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(1 + ppaMax * avf, 1, yieldMax)} text="SG 2.65" />
      <circle cx={plotX(2.5, 0, ppaMax)} cy={plotY(example, 1, yieldMax)} r="4" className="fig-point" />
      <PointLabel
        px={plotX(2.5, 0, ppaMax)}
        py={plotY(example, 1, yieldMax)}
        text={`2.5 lb/gal, ${example.toFixed(3)}`}
        side="left"
      />
    </ChartFrame>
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
  if (id === 'hydrostatic-depth') return <FigureShell id={id} number={number}><HydroChart /></FigureShell>;
  if (id === 'capacity-length') return <FigureShell id={id} number={number}><CapacityChart /></FigureShell>;
  if (id === 'hhp-versus-rate') return <FigureShell id={id} number={number}><HhpRateChart /></FigureShell>;
  if (id === 'blender-flow') return <FigureShell id={id} number={number}><BlenderFlow /></FigureShell>;
  if (id === 'hose-velocity') return <FigureShell id={id} number={number}><HoseVelocityChart /></FigureShell>;
  if (id === 'head-to-psi') return <FigureShell id={id} number={number}><HeadToPsiChart /></FigureShell>;
  if (id === 'parallel-series') return <FigureShell id={id} number={number}><ParallelSeries /></FigureShell>;
  if (id === 'bucket-fill-time') return <FigureShell id={id} number={number}><BucketFillChart /></FigureShell>;
  if (id === 'acid-dilution-water') return <FigureShell id={id} number={number}><AcidDilutionChart /></FigureShell>;
  if (id === 'acid-spot-volume') return <FigureShell id={id} number={number}><AcidSpotChart /></FigureShell>;
  if (id === 'slurry-yield-ppa') return <FigureShell id={id} number={number}><SlurryYieldChart /></FigureShell>;
  if (id === 'iron-union-match') return <FigureShell id={id} number={number}><IronUnionMatch /></FigureShell>;
  if (id === 'iron-velocity-rate') return <FigureShell id={id} number={number}><IronVelocityChart /></FigureShell>;
  if (id === 'iron-lines-split') return <FigureShell id={id} number={number}><IronLinesChart /></FigureShell>;
  return <FigureShell id={id} number={number}><GearChart /></FigureShell>;
}
