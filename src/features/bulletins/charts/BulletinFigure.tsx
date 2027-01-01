import type { ReactNode } from 'react';
import type { BulletinFigureId } from '../types';
import { F } from '../../../lib/formulas';
import { hoseVelocityFtS } from '../../hp/hoseCount';
import pumpCutawaySvg from './pump-cutaway.svg?raw';
import pumpFailureMapSvg from './pump-failure-map.svg?raw';
import pumpFluidPathSvg from './pump-fluid-path.svg?raw';
import blenderFlowSvg from './blender-flow.svg?raw';
import fracPumpTrailerSvg from './frac-pump-trailer.svg?raw';
import blenderTrailerSvg from './blender-trailer.svg?raw';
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
    caption: 'Low-pressure flow is the dashed line. High-pressure flow is the solid line. Relief and bleed-off are the marked branches.',
    description: 'Process path from the frac tanks to the wellhead.',
    assumptions: 'Owner layout drawing. The blender and the frac pump are the owner trailer drawings. Pump discharge check sits before the missile. Relief valve is upstream of the main-line check. Main-line check is near the wellhead. Bleed-off sits between that check and the wellhead.',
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
    assumptions: `Five plungers, 8 inch stroke, efficiency ${FIGURE_EFFICIENCY * 100} percent. Displacement uses the Rod Load calculator formula.`,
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
    caption: `Bars are the gear optimizer rates at ${formatTick(FIGURE_LOCKUP_RPM)} rpm. Gears 8 and 9 are extreme gears.`,
    description: 'Gear optimizer rate in each of the nine gears at 1,800 rpm.',
    assumptions: 'Bars use optimizer rates at the constant electric input. The pinion is 6.353. Efficiency is full. The top two gears are extreme.',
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
    description: 'Process path through a blender, from the frac tanks to the frac pumps.',
    assumptions: 'Owner layout drawing. Frac tanks are square-cornered trailers. The chemical tank is round. Densometer and flow meter sit on the discharge side.',
  },
  'frac-pump-trailer': {
    title: 'The electric trailer carries the motor, the transmission, and the pump',
    caption: 'Electric frac pump: constant-speed motor driving the pump through a powershift transmission.',
    description: 'Side view of the electric frac pump trailer.',
    assumptions: 'Owner drawing of the electric frac pump trailer. The motor runs at a constant speed. Rate changes by shifting the powershift transmission.',
  },
  'blender-trailer': {
    title: 'The blender trailer mixes the job between the tanks and the pumps',
    caption: 'Side view of the blender trailer. The callouts run from the engine and hydraulics to the sand hopper and the two manifolds.',
    description: 'Side view of the blender trailer.',
    assumptions: 'Owner drawing of the blender trailer. The tub and the suction and discharge manifold functions follow the reference view.',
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
  'fluid-fr-gallons': {
    title: 'Friction-reducer gallons rise with stage volume',
    caption: 'The marked point is 2,400 bbl at 0.50 GPT, 50.4 gal.',
    description: 'Friction-reducer gallons versus clean stage volume at 0.50 GPT.',
    assumptions: 'Gallons = clean barrels × 0.042 × GPT. The line is 0.50 GPT. A different setpoint moves the line.',
  },
  'fluid-viscosity-time': {
    title: 'A broken gel loses viscosity as the breaker works',
    caption: 'The marked point is 30 minutes, 270 cp at 170 reciprocal seconds.',
    description: 'Lab apparent viscosity versus time at 170 reciprocal seconds.',
    assumptions: 'Points are the lab sheet values at 170 sec⁻¹: 297, 299, 302, 270, 167, 37, and 0 cp at 0, 10, 20, 30, 40, 50, and 60 minutes. This is one fluid at 165 °F, not a universal curve.',
  },
  'foam-liquid-fraction': {
    title: 'Higher foam quality leaves less liquid in the same foam volume',
    caption: 'The marked point is 70 quality, 30 percent liquid.',
    description: 'Liquid fraction versus foam quality.',
    assumptions: 'Liquid fraction = 1 − quality. Quality is gas volume divided by foam volume at the stated pressure and temperature. The marked point is 70 quality.',
  },
  'foam-rate-quality': {
    title: 'Foam rate climbs as quality rises at a fixed liquid rate',
    caption: 'The marked point is 12 BPM of liquid at 80 quality, 60 BPM of foam.',
    description: 'Foam rate versus quality for 12 barrels per minute of liquid.',
    assumptions: 'Foam rate = liquid rate ÷ (1 − quality). The curve is 12 BPM of liquid. Quality is a fraction, so 80 quality is 0.80. Rates are at the stated pressure and temperature.',
  },
  'foam-hydrostatic-quality': {
    title: 'Foam hydrostatic falls as quality rises',
    caption: 'The marked point is 70 quality foam from 8.40 lb/gal liquid at 6,000 ft, about 786 psi.',
    description: 'Approximate foam hydrostatic versus quality.',
    assumptions: 'Foam density ≈ liquid density × (1 − quality), ignoring the weight of the gas. Hydrostatic psi = density × TVD × 0.05195. Liquid is 8.40 lb/gal. True vertical depth is 6,000 ft. This is a teaching approximation, not a gas-table calculation.',
  },
  'job-test-hold': {
    title: 'A passing pressure test holds; a leak lets the gauge fall',
    caption: 'The marked point is 5 minutes into an 8,600 psi test that is still holding.',
    description: 'Teaching traces of a holding pressure test and a leaking pressure test.',
    assumptions: 'The hold trace stays at 8,600 psi, the casing ceiling from the worked example. The leak trace falls from 8,600 psi to 7,900 psi over 8 minutes. These are teaching traces, not a recorded job.',
  },
  'job-hhp-rate': {
    title: 'Hydraulic horsepower rises with rate at a fixed pressure',
    caption: 'The marked point is 78 BPM at 8,900 psi, about 17,015 HHP.',
    description: 'Hydraulic horsepower versus rate at 8,900 psi.',
    assumptions: 'HHP = BPM × psi ÷ 40.8. The line is 8,900 psi. A different treating pressure moves the line.',
  },
  'job-isip-decline': {
    title: 'After the pumps stop, friction dies and pressure settles at ISIP',
    caption: 'The marked point is the first stable reading, 2,350 psi.',
    description: 'Teaching trace of surface pressure after a flush shutdown.',
    assumptions: 'The trace falls from a last pumping pressure of 4,827 psi to a stable 2,350 psi. Those two pressures are the worked-example values. The shape between them is a teaching trace, not a recorded job.',
  },
  'diag-net-pressure': {
    title: 'Net pressure rises with ISIP when density, depth, and closure stay fixed',
    caption: 'The marked point is 2,180 psi ISIP, about 1,018 psi net pressure.',
    description: 'Net pressure versus ISIP for 8.50 lb/gal fluid at 7,900 ft and 4,650 psi closure.',
    assumptions: 'Hydrostatic = 8.50 × 7,900 × 0.05195 = 3,488 psi. Net pressure = ISIP + hydrostatic − 4,650 psi closure. The line moves if density, depth, or closure changes.',
  },
  'comp-perf-friction': {
    title: 'Perforation friction rises with the square of rate',
    caption: 'The marked point is 70 BPM at f_perf 0.090, 441 psi.',
    description: 'Perforation friction versus rate for f_perf 0.090.',
    assumptions: 'Perforation friction = f_perf × BPM². The curve uses f_perf 0.090 from the worked example. A different coefficient moves the curve. Hole erosion lowers the real friction even if the job design coefficient stays the same.',
  },
  'fluid-efficiency-leakoff': {
    title: 'Lower efficiency means more of the pumped fluid has leaked off',
    caption: 'The marked point is 10,000 bbl pumped at 50% efficiency, 5,000 bbl still in the fracture.',
    description: 'Fluid still in the fracture versus fluid efficiency for a 10,000 barrel treatment.',
    assumptions: 'Fluid still in the fracture = barrels pumped × efficiency. Efficiency is the share of injected fluid that has not leaked off. The 40 to 60% band is the textbook balance range.',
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

function OwnerDrawing({ markup, label }: { markup: string; label: string }) {
  return <div className="fig-owner-drawing" role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: markup }} />;
}

function Cutaway() {
  return <OwnerDrawing markup={pumpCutawaySvg} label={COPY['pump-cutaway'].description} />;
}

function PartsTable() {
  return (
    <div className="manual-figure-table">
      <table className="tbl manual-parts">
        <colgroup>
          <col className="parts-no" />
          <col className="parts-name" />
          <col className="parts-job" />
        </colgroup>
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
  return <OwnerDrawing markup={pumpFluidPathSvg} label={COPY['fluid-path'].description} />;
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

const FAILURE_MARKS = [
  ['A', 'Packing: hot, leaking, or dry'],
  ['B', 'Plunger: scored or tapered'],
  ['C', 'Suction seat: washed'],
  ['D', 'Discharge seat: washed or stuck'],
  ['E', 'Bore intersection: crack or wash'],
  ['F', 'Cover seal: weep'],
  ['G', 'Stay rod: loose or broken'],
] as const;

function FailureMap() {
  return (
    <div className="fig-failure-map">
      <OwnerDrawing markup={pumpFailureMapSvg} label={COPY['failure-map'].description} />
    </div>
  );
}

function FailureLegend() {
  return (
    <ul className="manual-figure-legend">
      {FAILURE_MARKS.map(([letter, text]) => (
        <li key={letter}>
          <strong>{letter}.</strong> {text}
        </li>
      ))}
    </ul>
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
  const barW = 24;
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
        const x = left + 10 + index * 36;
        const h = (row.bpm / bpmMax) * height;
        const y = top + height - h;
        return (
          <g key={row.gear}>
            <rect x={x} y={y} width={barW} height={h} className={index >= 7 ? 'fig-bar' : index === 5 ? 'fig-bar-on' : 'fig-bar'} />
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
        Gear 6: ratio 2.01, {GEAR_ROWS[5]?.bpm.toFixed(1)} BPM. Gears 8–9 extreme.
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
  return <OwnerDrawing markup={blenderFlowSvg} label={COPY['blender-flow'].description} />;
}

function FracPumpTrailer() {
  return <OwnerDrawing markup={fracPumpTrailerSvg} label={COPY['frac-pump-trailer'].description} />;
}

function BlenderTrailer() {
  return <OwnerDrawing markup={blenderTrailerSvg} label={COPY['blender-trailer'].description} />;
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

function FoamLiquidChart() {
  const qMax = 90;
  const liqMax = 100;
  const series = axisTicks(0, qMax, 5).map((quality) => ({
    x: plotX(quality, 0, qMax),
    y: plotY(100 - quality, 0, liqMax),
  }));
  return (
    <ChartFrame
      label={COPY['foam-liquid-fraction'].description}
      xTicks={axisTicks(0, qMax, 15)}
      yTicks={axisTicks(0, liqMax, 20)}
      xMax={qMax}
      yMax={liqMax}
      xTitle="Foam quality, percent"
      yTitle="Liquid in the foam, percent"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(10, 0, liqMax)} text="liquid %" />
      <circle cx={plotX(70, 0, qMax)} cy={plotY(30, 0, liqMax)} r="4" className="fig-point" />
      <PointLabel px={plotX(70, 0, qMax)} py={plotY(30, 0, liqMax)} text="70 quality, 30% liquid" side="left" />
    </ChartFrame>
  );
}

function FoamRateChart() {
  const qMin = 50;
  const qMax = 85;
  const rateMax = 90;
  const liquid = 12;
  const rateAt = (quality: number) => liquid / (1 - quality / 100);
  const series = axisTicks(50, 85, 1).map((quality) => ({
    x: plotX(quality, qMin, qMax),
    y: plotY(rateAt(quality), 0, rateMax),
  }));
  const example = rateAt(80);
  return (
    <ChartFrame
      label={COPY['foam-rate-quality'].description}
      xTicks={axisTicks(50, 85, 5)}
      yTicks={axisTicks(0, rateMax, 15)}
      xMin={qMin}
      xMax={qMax}
      yMax={rateMax}
      xTitle="Foam quality, percent"
      yTitle="Foam rate, BPM"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(rateAt(85), 0, rateMax)} text="12 BPM liquid" />
      <circle cx={plotX(80, qMin, qMax)} cy={plotY(example, 0, rateMax)} r="4" className="fig-point" />
      <PointLabel px={plotX(80, qMin, qMax)} py={plotY(example, 0, rateMax)} text={`80 quality, ${example.toFixed(0)} BPM`} side="left" />
    </ChartFrame>
  );
}

function FoamHydroChart() {
  const qMax = 85;
  const psiMax = 2800;
  const dens = 8.4;
  const tvd = 6000;
  const psiAt = (quality: number) => dens * (1 - quality / 100) * tvd * 0.05195;
  const series = axisTicks(0, qMax, 5).map((quality) => ({
    x: plotX(quality, 0, qMax),
    y: plotY(psiAt(quality), 0, psiMax),
  }));
  const example = psiAt(70);
  return (
    <ChartFrame
      label={COPY['foam-hydrostatic-quality'].description}
      xTicks={axisTicks(0, qMax, 17)}
      yTicks={axisTicks(0, psiMax, 700)}
      xMax={qMax}
      yMax={psiMax}
      xTitle="Foam quality, percent"
      yTitle="Approx. hydrostatic, psi"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(psiAt(85), 0, psiMax)} text="8.40 lb/gal" />
      <circle cx={plotX(70, 0, qMax)} cy={plotY(example, 0, psiMax)} r="4" className="fig-point" />
      <PointLabel px={plotX(70, 0, qMax)} py={plotY(example, 0, psiMax)} text={`70 quality, ${Math.round(example)} psi`} side="left" />
    </ChartFrame>
  );
}

function JobTestChart() {
  const minMax = 8;
  const psiMax = 10000;
  const hold = axisTicks(0, minMax, 1).map((minute) => ({
    x: plotX(minute, 0, minMax),
    y: plotY(8600, 0, psiMax),
  }));
  const leak = axisTicks(0, minMax, 1).map((minute) => ({
    x: plotX(minute, 0, minMax),
    y: plotY(8600 - minute * 87.5, 0, psiMax),
  }));
  return (
    <ChartFrame
      label={COPY['job-test-hold'].description}
      xTicks={axisTicks(0, minMax, 2)}
      yTicks={axisTicks(0, psiMax, 2000)}
      xMax={minMax}
      yMax={psiMax}
      xTitle="Test time, minutes"
      yTitle="Surface pressure, psi"
    >
      <path d={linePath(hold)} className="fig-line-a" />
      <path d={linePath(leak)} className="fig-line-b" />
      <CurveEnd y={plotY(8600, 0, psiMax)} text="holds" />
      <CurveEnd y={plotY(7900, 0, psiMax)} text="leaks" />
      <circle cx={plotX(5, 0, minMax)} cy={plotY(8600, 0, psiMax)} r="4" className="fig-point" />
      <PointLabel px={plotX(5, 0, minMax)} py={plotY(8600, 0, psiMax)} text="5 min, 8,600 psi" side="left" below />
    </ChartFrame>
  );
}

function JobHhpChart() {
  const bpmMax = 100;
  const hhpMax = 24000;
  const psi = 8900;
  const series = axisTicks(0, bpmMax, 5).map((bpm) => ({
    x: plotX(bpm, 0, bpmMax),
    y: plotY((bpm * psi) / 40.8, 0, hhpMax),
  }));
  const example = (78 * psi) / 40.8;
  return (
    <ChartFrame
      label={COPY['job-hhp-rate'].description}
      xTicks={axisTicks(0, bpmMax, 20)}
      yTicks={axisTicks(0, hhpMax, 6000)}
      xMax={bpmMax}
      yMax={hhpMax}
      xTitle="Rate, BPM"
      yTitle="Hydraulic horsepower"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY((bpmMax * psi) / 40.8, 0, hhpMax)} text="8,900 psi" />
      <circle cx={plotX(78, 0, bpmMax)} cy={plotY(example, 0, hhpMax)} r="4" className="fig-point" />
      <PointLabel px={plotX(78, 0, bpmMax)} py={plotY(example, 0, hhpMax)} text={`78 BPM, ${Math.round(example).toLocaleString()} HHP`} side="left" />
    </ChartFrame>
  );
}

function JobIsipChart() {
  const minMax = 6;
  const psiMax = 6000;
  const points = [
    [0, 4827],
    [1, 3600],
    [2, 2800],
    [3, 2450],
    [4, 2350],
    [5, 2350],
    [6, 2350],
  ] as const;
  const series = points.map(([minute, psi]) => ({
    x: plotX(minute, 0, minMax),
    y: plotY(psi, 0, psiMax),
  }));
  return (
    <ChartFrame
      label={COPY['job-isip-decline'].description}
      xTicks={axisTicks(0, minMax, 1)}
      yTicks={axisTicks(0, psiMax, 1000)}
      xMax={minMax}
      yMax={psiMax}
      xTitle="Minutes after pumps stop"
      yTitle="Surface pressure, psi"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(2350, 0, psiMax)} text="ISIP" />
      <circle cx={plotX(4, 0, minMax)} cy={plotY(2350, 0, psiMax)} r="4" className="fig-point" />
      <PointLabel px={plotX(4, 0, minMax)} py={plotY(2350, 0, psiMax)} text="2,350 psi" side="left" />
    </ChartFrame>
  );
}

function DiagNetChart() {
  const isipMin = 1200;
  const isipMax = 3200;
  const netMax = 2200;
  const hydro = 8.5 * 7900 * 0.05195;
  const closure = 4650;
  const netAt = (isip: number) => isip + hydro - closure;
  const series = axisTicks(isipMin, isipMax, 100).map((isip) => ({
    x: plotX(isip, isipMin, isipMax),
    y: plotY(netAt(isip), 0, netMax),
  }));
  const example = netAt(2180);
  return (
    <ChartFrame
      label={COPY['diag-net-pressure'].description}
      xTicks={axisTicks(isipMin, isipMax, 400)}
      yTicks={axisTicks(0, netMax, 400)}
      xMin={isipMin}
      xMax={isipMax}
      yMax={netMax}
      xTitle="ISIP, psi"
      yTitle="Net pressure, psi"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(netAt(isipMax), 0, netMax)} text="8.50 lb/gal" />
      <circle cx={plotX(2180, isipMin, isipMax)} cy={plotY(example, 0, netMax)} r="4" className="fig-point" />
      <PointLabel px={plotX(2180, isipMin, isipMax)} py={plotY(example, 0, netMax)} text={`2,180 psi, ${Math.round(example).toLocaleString()} psi`} side="left" />
    </ChartFrame>
  );
}

function CompPerfChart() {
  const bpmMax = 100;
  const psiMax = 1000;
  const coeff = 0.09;
  const series = axisTicks(0, bpmMax, 5).map((bpm) => ({
    x: plotX(bpm, 0, bpmMax),
    y: plotY(coeff * bpm * bpm, 0, psiMax),
  }));
  const example = coeff * 70 * 70;
  return (
    <ChartFrame
      label={COPY['comp-perf-friction'].description}
      xTicks={axisTicks(0, bpmMax, 20)}
      yTicks={axisTicks(0, psiMax, 200)}
      xMax={bpmMax}
      yMax={psiMax}
      xTitle="Rate, BPM"
      yTitle="Perforation friction, psi"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(coeff * bpmMax * bpmMax, 0, psiMax)} text="f_perf 0.090" />
      <circle cx={plotX(70, 0, bpmMax)} cy={plotY(example, 0, psiMax)} r="4" className="fig-point" />
      <PointLabel px={plotX(70, 0, bpmMax)} py={plotY(example, 0, psiMax)} text={`70 BPM, ${example.toFixed(0)} psi`} side="left" />
    </ChartFrame>
  );
}

function FluidFrChart() {
  const bblMax = 4000;
  const galMax = 90;
  const example = 2400 * 0.042 * 0.5;
  const series = axisTicks(0, bblMax, 200).map((bbl) => ({
    x: plotX(bbl, 0, bblMax),
    y: plotY(bbl * 0.042 * 0.5, 0, galMax),
  }));
  return (
    <ChartFrame
      label={COPY['fluid-fr-gallons'].description}
      xTicks={axisTicks(0, bblMax, 1000)}
      yTicks={axisTicks(0, galMax, 15)}
      xMax={bblMax}
      yMax={galMax}
      xTitle="Clean stage volume, bbl"
      yTitle="Friction reducer, gal"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(bblMax * 0.042 * 0.5, 0, galMax)} text="0.50 GPT" />
      <circle cx={plotX(2400, 0, bblMax)} cy={plotY(example, 0, galMax)} r="4" className="fig-point" />
      <PointLabel px={plotX(2400, 0, bblMax)} py={plotY(example, 0, galMax)} text={`2,400 bbl, ${example.toFixed(1)} gal`} side="left" />
    </ChartFrame>
  );
}

function FluidViscosityChart() {
  const minMax = 60;
  const cpMax = 360;
  const points = [
    [0, 297],
    [10, 299],
    [20, 302],
    [30, 270],
    [40, 167],
    [50, 37],
    [60, 0],
  ] as const;
  const series = points.map(([minute, cp]) => ({
    x: plotX(minute, 0, minMax),
    y: plotY(cp, 0, cpMax),
  }));
  return (
    <ChartFrame
      label={COPY['fluid-viscosity-time'].description}
      xTicks={axisTicks(0, minMax, 10)}
      yTicks={axisTicks(0, cpMax, 60)}
      xMax={minMax}
      yMax={cpMax}
      xTitle="Time, minutes"
      yTitle="Viscosity, cp"
    >
      <path d={linePath(series)} className="fig-line-a" />
      <CurveEnd y={plotY(0, 0, cpMax) - 8} text="170 s⁻¹" />
      <circle cx={plotX(30, 0, minMax)} cy={plotY(270, 0, cpMax)} r="4" className="fig-point" />
      <PointLabel px={plotX(30, 0, minMax)} py={plotY(270, 0, cpMax)} text="30 min, 270 cp" side="left" below />
    </ChartFrame>
  );
}

function FluidEfficiencyChart() {
  const effMax = 100;
  const bblMax = 10000;
  const pumped = 10000;
  const example = pumped * 0.5;
  const series = axisTicks(0, effMax, 5).map((eff) => ({
    x: plotX(eff, 0, effMax),
    y: plotY(pumped * (eff / 100), 0, bblMax),
  }));
  return (
    <ChartFrame
      label={COPY['fluid-efficiency-leakoff'].description}
      xTicks={axisTicks(0, effMax, 20)}
      yTicks={axisTicks(0, bblMax, 2000)}
      xMax={effMax}
      yMax={bblMax}
      xTitle="Fluid efficiency, percent"
      yTitle="Fluid still in fracture, bbl"
    >
      <rect
        x={plotX(40, 0, effMax)}
        y={PLOT_TOP}
        width={plotX(60, 0, effMax) - plotX(40, 0, effMax)}
        height={PLOT_HEIGHT}
        className="fig-over"
      />
      <path d={linePath(series)} className="fig-line-a" />
      <text x={plotX(42, 0, effMax)} y={PLOT_TOP + 16} className="fig-small">
        40 to 60%
      </text>
      <CurveEnd y={plotY(pumped, 0, bblMax)} text="10,000 bbl" />
      <circle cx={plotX(50, 0, effMax)} cy={plotY(example, 0, bblMax)} r="4" className="fig-point" />
      <PointLabel px={plotX(50, 0, effMax)} py={plotY(example, 0, bblMax)} text="50%, 5,000 bbl" side="left" />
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
      <line
        x1={plotX((velMax / F.ironVel(1, 2)), 0, bpmMax)}
        y1={PLOT_TOP}
        x2={LABEL_X}
        y2={PLOT_TOP + 2}
        className="fig-leader"
      />
      <line
        x1={plotX((velMax / F.ironVel(1, 2.56)), 0, bpmMax)}
        y1={PLOT_TOP}
        x2={LABEL_X}
        y2={PLOT_TOP + 16}
        className="fig-leader"
      />
      <line
        x1={plotX(bpmMax, 0, bpmMax)}
        y1={plotY(F.ironVel(bpmMax, 3), 0, velMax)}
        x2={LABEL_X}
        y2={PLOT_TOP + 30}
        className="fig-leader"
      />
      <CurveEnd y={PLOT_TOP + 2} text="2.0 in" />
      <CurveEnd y={PLOT_TOP + 16} text="2.56 in" />
      <CurveEnd y={PLOT_TOP + 30} text="3.0 in" />
      <CurveEnd y={plotY(F.ironVel(bpmMax, 4), 0, velMax)} text="4.0 in" />
      <text x={plotX(1.2, 0, bpmMax)} y={plotY(62, 0, velMax)} className="fig-small">
        Above 35 ft/s
      </text>
      <circle cx={plotX(8, 0, bpmMax)} cy={plotY(example, 0, velMax)} r="4" className="fig-point" />
      <line
        x1={plotX(8, 0, bpmMax) - 2}
        y1={plotY(example, 0, velMax) - 5}
        x2={plotX(8, 0, bpmMax) - 8}
        y2={plotY(example, 0, velMax) - 16}
        className="fig-leader"
      />
      <text
        x={plotX(8, 0, bpmMax) - 10}
        y={plotY(example, 0, velMax) - 18}
        textAnchor="end"
        className="fig-small"
      >
        {`${example.toFixed(1)} ft/s`}
      </text>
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
  if (id === 'failure-map') {
    return (
      <FigureShell id={id} number={number} extra={<FailureLegend />}>
        <FailureMap />
      </FigureShell>
    );
  }
  if (id === 'rate-falling-tree') return <FigureShell id={id} number={number}><RateFallingTree /></FigureShell>;
  if (id === 'hydrostatic-depth') return <FigureShell id={id} number={number}><HydroChart /></FigureShell>;
  if (id === 'capacity-length') return <FigureShell id={id} number={number}><CapacityChart /></FigureShell>;
  if (id === 'hhp-versus-rate') return <FigureShell id={id} number={number}><HhpRateChart /></FigureShell>;
  if (id === 'blender-flow') return <FigureShell id={id} number={number}><BlenderFlow /></FigureShell>;
  if (id === 'frac-pump-trailer') return <FigureShell id={id} number={number}><FracPumpTrailer /></FigureShell>;
  if (id === 'blender-trailer') return <FigureShell id={id} number={number}><BlenderTrailer /></FigureShell>;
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
  if (id === 'fluid-fr-gallons') return <FigureShell id={id} number={number}><FluidFrChart /></FigureShell>;
  if (id === 'fluid-viscosity-time') return <FigureShell id={id} number={number}><FluidViscosityChart /></FigureShell>;
  if (id === 'fluid-efficiency-leakoff') return <FigureShell id={id} number={number}><FluidEfficiencyChart /></FigureShell>;
  if (id === 'foam-liquid-fraction') return <FigureShell id={id} number={number}><FoamLiquidChart /></FigureShell>;
  if (id === 'foam-rate-quality') return <FigureShell id={id} number={number}><FoamRateChart /></FigureShell>;
  if (id === 'foam-hydrostatic-quality') return <FigureShell id={id} number={number}><FoamHydroChart /></FigureShell>;
  if (id === 'job-test-hold') return <FigureShell id={id} number={number}><JobTestChart /></FigureShell>;
  if (id === 'job-hhp-rate') return <FigureShell id={id} number={number}><JobHhpChart /></FigureShell>;
  if (id === 'job-isip-decline') return <FigureShell id={id} number={number}><JobIsipChart /></FigureShell>;
  if (id === 'diag-net-pressure') return <FigureShell id={id} number={number}><DiagNetChart /></FigureShell>;
  if (id === 'comp-perf-friction') return <FigureShell id={id} number={number}><CompPerfChart /></FigureShell>;
  return <FigureShell id={id} number={number}><GearChart /></FigureShell>;
}
