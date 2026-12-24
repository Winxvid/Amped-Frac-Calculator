import type { ReactNode } from 'react';
import type { BulletinFigureId } from '../types';
import {
  FIGURE_EFFICIENCY,
  FIGURE_QUINT,
  FIGURE_ROD_RATIO,
  bulletinRodLoadLbf,
  governingPressurePsi,
  hhpCurvePoints,
  rateAtCrankRpm,
  rippleSeries,
  rippleStats,
  rodLoadSeries,
} from './pumpMath';

type FigureCopy = {
  number: string;
  title: string;
  caption: string;
  description: string;
  assumptions: string;
};

const COPY: Record<BulletinFigureId, FigureCopy> = {
  'pump-cutaway': {
    number: 'Figure 1',
    title: 'One crank turn pulls fluid in, then pushes it out',
    caption: 'The power end turns the crank. The plunger and the two valves decide which way the slurry moves.',
    description:
      'Schematic of a plunger pump. On the suction stroke the plunger retracts, the suction valve opens, and the discharge valve stays shut. On the discharge stroke the plunger advances, the suction valve shuts, and the discharge valve opens.',
    assumptions: 'Original schematic. Valve timing is the ideal case, with no leak and no delay.',
  },
  'fluid-path': {
    number: 'Figure 2',
    title: 'The frac pump can only move what the suction side delivers',
    caption: 'Fluid goes from the tanks through the blender, into the pump, and out through the treating iron to the wellhead.',
    description:
      'Flow path from frac tanks to the blender, suction manifold, high-pressure pump, check valve, missile, and wellhead.',
    assumptions: 'Layout sketch, not a pad drawing. Hose count and iron rating come from the job procedure.',
  },
  'pressure-traces': {
    number: 'Figure 3',
    title: 'A washed valve and a lost prime do not draw the same pressure trace',
    caption: 'Illustrative shape, not recorded data. Use the shape to name the problem, then confirm it on the pump.',
    description:
      'Three illustrative pressure traces. Normal discharge pressure is a steady band with a small ripple. Losing prime shows a falling, uneven pressure. A washed valve shows a repeating dip once each crank cycle.',
    assumptions: 'Illustrative shape, not recorded data. The vertical scale is relative, not psi from a job.',
  },
  'rod-load-pressure': {
    number: 'Figure 4',
    title: 'A larger plunger reaches the same rod load at a lower pressure',
    caption: 'Rod load is plunger area times pressure. Area comes from the Rod Load calculator.',
    description:
      'Rod load in pounds versus treating pressure for 4.0, 4.5, and 5.0 inch plungers. Each line rises in proportion to pressure, and the larger plunger is the steeper line.',
    assumptions: 'Area = π × (diameter ÷ 2)², the same area used by the Rod Load calculator. Lines stop at 12,000 psi for the figure scale.',
  },
  'hhp-rate-limit': {
    number: 'Figure 5',
    title: 'At fixed horsepower, higher pressure means less rate',
    caption: 'The dashed vertical line is the governing pressure limit for the named fluid end and plunger.',
    description:
      'Rate versus pressure at a constant 1,800 hydraulic horsepower, with the governing pressure ceiling for a 4.5 inch plunger on the named quintuplex fluid end.',
    assumptions:
      'Example horsepower of 1,800 HHP, not a fleet rating. HHP = BPM × psi ÷ 40.8. Ceiling is the lower of rod-load pressure and the fluid-end rating in the Rod Load checker.',
  },
  'flow-ripple': {
    number: 'Figure 6',
    title: 'Five plungers deliver a smoother discharge than three',
    caption: 'The curves are slider-crank discharge rates over one crank revolution, scaled to each pump’s own average.',
    description:
      'Discharge flow versus crank angle for a triplex and a quintuplex. The triplex trace swings farther above and below its average than the quintuplex trace.',
    assumptions: `Connecting-rod ratio L/r = ${FIGURE_ROD_RATIO}, an assumption for this figure, not a measured pump dimension. Ideal valves, no compressibility.`,
  },
  'rate-vs-speed': {
    number: 'Figure 7',
    title: 'At the same crank speed, a larger plunger moves more rate',
    caption: 'Rate uses the calculator displacement and the calculator’s default volumetric efficiency.',
    description:
      'Pump rate versus crank speed for 4.0, 4.5, and 5.0 inch plungers on a five-plunger, 8 inch stroke fluid end.',
    assumptions: `Five plungers, 8 inch stroke, volumetric efficiency ${FIGURE_EFFICIENCY}. Displacement uses the Rod Load calculator formula.`,
  },
};

function FigureShell({ id, number, children }: { id: BulletinFigureId; number: number; children: ReactNode }) {
  const copy = COPY[id];
  return (
    <figure className="manual-figure">
      <figcaption>
        <span className="manual-figure-kicker">Figure {number}</span>
        <strong>{copy.title}</strong>
      </figcaption>
      <div className="manual-figure-plot">{children}</div>
      <p className="manual-figure-caption">{copy.caption}</p>
      <p className="manual-figure-note">{copy.assumptions}</p>
      <p className="manual-figure-desc">{copy.description}</p>
    </figure>
  );
}

function Cutaway() {
  return (
    <svg viewBox="0 0 360 210" role="img" aria-label={COPY['pump-cutaway'].description}>
      <text x="90" y="18" textAnchor="middle" className="fig-label">Suction stroke</text>
      <text x="270" y="18" textAnchor="middle" className="fig-label">Discharge stroke</text>
      <StrokePanel x={16} discharge={false} />
      <StrokePanel x={196} discharge={true} />
    </svg>
  );
}

function StrokePanel({ x, discharge }: { x: number; discharge: boolean }) {
  const plungerX = discharge ? x + 70 : x + 54;
  return (
    <g>
      <rect x={x} y="36" width="70" height="88" className="fig-box" />
      <circle cx={x + 28} cy="80" r="16" className="fig-line" />
      <line x1={x + 28} y1="80" x2={plungerX} y2="80" className="fig-stroke" />
      <rect x={plungerX} y="70" width="28" height="20" className="fig-fill" />
      <rect x={x + 78} y="48" width="70" height="64" className="fig-box" />
      <polygon points={`${x + 104},58 ${x + 120},58 ${x + 112},70`} className={discharge ? 'fig-fill' : 'fig-box'} />
      <polygon points={`${x + 104},102 ${x + 120},102 ${x + 112},90`} className={discharge ? 'fig-box' : 'fig-fill'} />
      <text x={x + 35} y="140" textAnchor="middle" className="fig-small">Power end</text>
      <text x={x + 112} y="140" textAnchor="middle" className="fig-small">Fluid end</text>
      <text x={x + 70} y="158" textAnchor="middle" className="fig-small">{discharge ? 'Disch. valve open' : 'Suction valve open'}</text>
      <text x={x + 70} y="174" textAnchor="middle" className="fig-small">{discharge ? 'Suction valve shut' : 'Disch. valve shut'}</text>
      <text x={x + 70} y="196" textAnchor="middle" className="fig-small">{discharge ? 'Plunger forward' : 'Plunger back'}</text>
    </g>
  );
}

function FluidPath() {
  const rows = [
    ['Tanks', 'Blender', 'Suction', 'Pump'],
    ['Check', 'Missile', 'Wellhead'],
  ];
  return (
    <svg viewBox="0 0 360 150" role="img" aria-label={COPY['fluid-path'].description}>
      {rows.map((row, rowIndex) =>
        row.map((step, index) => {
          const x = 16 + index * 86;
          const y = 16 + rowIndex * 58;
          return (
            <g key={step}>
              <rect x={x} y={y} width="74" height="36" className="fig-box" />
              <text x={x + 37} y={y + 23} textAnchor="middle" className="fig-small">{step}</text>
              {index < row.length - 1 ? <line x1={x + 74} y1={y + 18} x2={x + 86} y2={y + 18} className="fig-stroke" /> : null}
            </g>
          );
        }),
      )}
      <text x="180" y="138" textAnchor="middle" className="fig-small">Low-pressure side ends at the pump suction</text>
    </svg>
  );
}

function PressureTraces() {
  const normal = 'M8 40 C 30 36, 50 44, 72 40 S 110 36, 140 40 S 170 44, 200 40';
  const prime = 'M8 36 C 40 38, 70 48, 100 62 S 150 78, 200 86';
  const valve = 'M8 42 L 28 42 L 36 58 L 48 42 L 78 42 L 86 58 L 98 42 L 128 42 L 136 58 L 148 42 L 178 42 L 186 58 L 200 42';
  return (
    <svg viewBox="0 0 360 168" role="img" aria-label={COPY['pressure-traces'].description}>
      <text x="8" y="16" className="fig-label">Normal</text>
      <path d={normal} className="fig-stroke" transform="translate(140 0)" />
      <text x="8" y="64" className="fig-label">Losing prime</text>
      <path d={prime} className="fig-dash" transform="translate(140 28)" />
      <text x="8" y="116" className="fig-label">Washed valve</text>
      <path d={valve} className="fig-stroke" transform="translate(140 78)" />
      <text x="180" y="160" textAnchor="middle" className="fig-small">Relative pressure, not a job record</text>
    </svg>
  );
}

function linePath(points: Array<{ x: number; y: number }>): string {
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ');
}

function RodLoadChart() {
  const bores = [4, 4.5, 5];
  const psiMax = 12000;
  const lbfMax = bulletinRodLoadLbf(5, psiMax);
  const left = 48;
  const top = 28;
  const width = 230;
  const height = 140;
  const x = (psi: number) => left + (psi / psiMax) * width;
  const y = (lbf: number) => top + height - (lbf / lbfMax) * height;
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label={COPY['rod-load-pressure'].description}>
      <line x1={left} y1={top} x2={left} y2={top + height} className="fig-axis" />
      <line x1={left} y1={top + height} x2={left + width} y2={top + height} className="fig-axis" />
      {bores.map((bore, index) => {
        const series = rodLoadSeries(bore, psiMax).map((point) => ({ x: x(point.psi), y: y(point.lbf) }));
        const end = series[series.length - 1];
        return (
          <g key={bore}>
            <path d={linePath(series)} className={index === 1 ? 'fig-stroke' : 'fig-dash'} />
            <text x={left + width + 6} y={end.y + 4} className="fig-small">{bore.toFixed(1)} in</text>
          </g>
        );
      })}
      <text x="170" y="204" textAnchor="middle" className="fig-small">Treating pressure, psi</text>
      <text x="14" y="100" textAnchor="middle" className="fig-small" transform="rotate(-90 14 100)">Rod load, lbf</text>
    </svg>
  );
}

function HhpChart() {
  const hhp = 1800;
  const ceiling = governingPressurePsi(FIGURE_QUINT.bore, FIGURE_QUINT.maxRodLoadLbf, FIGURE_QUINT.maxPsi);
  const psiMin = 4000;
  const psiMax = Math.max(ceiling, 13000);
  const points = hhpCurvePoints(hhp, psiMin, Math.min(psiMax, ceiling));
  const bpmMax = Math.max(...points.map((point) => point.bpm)) * 1.05;
  const left = 48;
  const top = 28;
  const width = 250;
  const height = 140;
  const x = (psi: number) => left + ((psi - psiMin) / (psiMax - psiMin)) * width;
  const y = (bpm: number) => top + height - (bpm / bpmMax) * height;
  const path = linePath(points.map((point) => ({ x: x(point.psi), y: y(point.bpm) })));
  const ceilX = x(ceiling);
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label={COPY['hhp-rate-limit'].description}>
      <line x1={left} y1={top} x2={left} y2={top + height} className="fig-axis" />
      <line x1={left} y1={top + height} x2={left + width} y2={top + height} className="fig-axis" />
      <path d={path} className="fig-stroke" />
      <line x1={ceilX} y1={top} x2={ceilX} y2={top + height} className="fig-dash" />
      <text x={ceilX - 6} y={top - 8} textAnchor="end" className="fig-small">Limit {Math.round(ceiling).toLocaleString()} psi</text>
      <text x={left + 10} y={top + height - 10} className="fig-small">1,800 HHP example</text>
      <text x="180" y="200" textAnchor="middle" className="fig-small">Treating pressure, psi</text>
      <text x="14" y="100" textAnchor="middle" className="fig-small" transform="rotate(-90 14 100)">Rate, BPM</text>
      <text x="180" y="216" textAnchor="middle" className="fig-small">The pump cannot run past the pressure ceiling.</text>
    </svg>
  );
}

function RippleChart() {
  const triplex = rippleSeries(3);
  const quint = rippleSeries(5);
  const triMean = rippleStats(3).mean;
  const quinMean = rippleStats(5).mean;
  const left = 44;
  const top = 18;
  const width = 270;
  const height = 140;
  const x = (deg: number) => left + (deg / 360) * width;
  const y = (value: number) => top + height - ((value - 0.6) / 1.0) * height;
  const triPath = linePath(triplex.map((point) => ({ x: x(point.deg), y: y(point.q / triMean) })));
  const quinPath = linePath(quint.map((point) => ({ x: x(point.deg), y: y(point.q / quinMean) })));
  return (
    <svg viewBox="0 0 360 210" role="img" aria-label={COPY['flow-ripple'].description}>
      <line x1={left} y1={top} x2={left} y2={top + height} className="fig-axis" />
      <line x1={left} y1={top + height} x2={left + width} y2={top + height} className="fig-axis" />
      <path d={triPath} className="fig-dash" />
      <path d={quinPath} className="fig-stroke" />
      <text x={left + 6} y={top + 14} className="fig-small">Triplex, dashed</text>
      <text x={left + 6} y={top + 28} className="fig-small">Quintuplex, solid</text>
      <text x="180" y="188" textAnchor="middle" className="fig-small">Crank angle, degrees</text>
      <text x="14" y="96" textAnchor="middle" className="fig-small" transform="rotate(-90 14 96)">Flow / average</text>
    </svg>
  );
}

function RateSpeedChart() {
  const bores = [4, 4.5, 5];
  const rpmMax = 250;
  const rateMax = rateAtCrankRpm(rpmMax, 5, 5, 8) * 1.05;
  const left = 48;
  const top = 28;
  const width = 230;
  const height = 140;
  const x = (rpm: number) => left + (rpm / rpmMax) * width;
  const y = (bpm: number) => top + height - (bpm / rateMax) * height;
  return (
    <svg viewBox="0 0 360 210" role="img" aria-label={COPY['rate-vs-speed'].description}>
      <line x1={left} y1={top} x2={left} y2={top + height} className="fig-axis" />
      <line x1={left} y1={top + height} x2={left + width} y2={top + height} className="fig-axis" />
      {bores.map((bore, index) => {
        const series = [0, 50, 100, 150, 200, 250].map((rpm) => ({
          x: x(rpm),
          y: y(rateAtCrankRpm(rpm, 5, bore, 8)),
        }));
        const end = series[series.length - 1];
        return (
          <g key={bore}>
            <path d={linePath(series)} className={index === 1 ? 'fig-stroke' : 'fig-dash'} />
            <text x={left + width + 6} y={end.y + 4} className="fig-small">{bore.toFixed(1)} in</text>
          </g>
        );
      })}
      <text x="170" y="204" textAnchor="middle" className="fig-small">Crank speed, rpm</text>
      <text x="14" y="100" textAnchor="middle" className="fig-small" transform="rotate(-90 14 100)">Rate, BPM</text>
    </svg>
  );
}

export function figureReaderText(id: BulletinFigureId, number = 1): string {
  const copy = COPY[id];
  return `Figure ${number} ${copy.title} ${copy.caption} ${copy.assumptions} ${copy.description}`;
}

export function BulletinFigure({ id, number = 1 }: { id: BulletinFigureId; number?: number }) {
  if (id === 'pump-cutaway') return <FigureShell id={id} number={number}><Cutaway /></FigureShell>;
  if (id === 'fluid-path') return <FigureShell id={id} number={number}><FluidPath /></FigureShell>;
  if (id === 'pressure-traces') return <FigureShell id={id} number={number}><PressureTraces /></FigureShell>;
  if (id === 'rod-load-pressure') return <FigureShell id={id} number={number}><RodLoadChart /></FigureShell>;
  if (id === 'hhp-rate-limit') return <FigureShell id={id} number={number}><HhpChart /></FigureShell>;
  if (id === 'flow-ripple') return <FigureShell id={id} number={number}><RippleChart /></FigureShell>;
  return <FigureShell id={id} number={number}><RateSpeedChart /></FigureShell>;
}

