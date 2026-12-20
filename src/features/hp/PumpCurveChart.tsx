import type { CurvePoint } from './pumpCurve';

type PumpCurveChartProps = {
  curves: { gear: number; points: CurvePoint[]; active?: boolean }[];
  operatingRate?: number | null;
  operatingPsi?: number | null;
  rodLoadPsi?: number | null;
  fluidEndPsi?: number | null;
};

const W = 360;
const H = 240;
const PAD = { l: 42, r: 12, t: 14, b: 32 };

export function PumpCurveChart({
  curves,
  operatingRate,
  operatingPsi,
  rodLoadPsi,
  fluidEndPsi,
}: PumpCurveChartProps) {
  const points = curves.flatMap((c) => c.points);
  if (points.length === 0) {
    return (
      <div className="rod-note">
        Select a fluid end, transmission, and gear to draw the rate–pressure curve.
      </div>
    );
  }

  const maxRate = Math.max(
    1,
    ...points.map((p) => p.rate),
    operatingRate && operatingRate > 0 ? operatingRate : 0,
  ) * 1.08;
  const maxPsi = Math.max(
    1000,
    ...points.map((p) => p.pressureLimit),
    rodLoadPsi && rodLoadPsi > 0 ? rodLoadPsi : 0,
    fluidEndPsi && fluidEndPsi > 0 ? fluidEndPsi : 0,
    operatingPsi && operatingPsi > 0 ? operatingPsi : 0,
  ) * 1.08;

  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;
  const x = (rate: number) => PAD.l + (rate / maxRate) * innerW;
  const y = (psi: number) => PAD.t + innerH - (psi / maxPsi) * innerH;

  const pathFor = (pts: CurvePoint[]) =>
    pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(p.rate).toFixed(1)} ${y(p.pressureLimit).toFixed(1)}`)
      .join(' ');

  return (
    <div className="pump-curve-wrap">
      <svg
        className="pump-curve-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Pump curve of rate versus pressure limit"
      >
        <rect x={0} y={0} width={W} height={H} fill="transparent" />
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const yy = PAD.t + innerH * (1 - t);
          const psi = Math.round(maxPsi * t);
          return (
            <g key={t}>
              <line
                x1={PAD.l}
                x2={W - PAD.r}
                y1={yy}
                y2={yy}
                stroke="var(--border)"
                strokeWidth={1}
              />
              <text x={PAD.l - 6} y={yy + 3} textAnchor="end" fontSize={9} fill="var(--text2)">
                {psi >= 1000 ? `${Math.round(psi / 1000)}k` : psi}
              </text>
            </g>
          );
        })}
        {fluidEndPsi && fluidEndPsi > 0 ? (
          <line
            x1={PAD.l}
            x2={W - PAD.r}
            y1={y(fluidEndPsi)}
            y2={y(fluidEndPsi)}
            stroke="#2563eb"
            strokeDasharray="4 3"
            strokeWidth={1.5}
          />
        ) : null}
        {rodLoadPsi && rodLoadPsi > 0 ? (
          <line
            x1={PAD.l}
            x2={W - PAD.r}
            y1={y(Math.min(rodLoadPsi, maxPsi))}
            y2={y(Math.min(rodLoadPsi, maxPsi))}
            stroke="#dc2626"
            strokeDasharray="3 3"
            strokeWidth={1.5}
          />
        ) : null}
        {curves.map((curve) =>
          curve.points.length > 1 ? (
            <path
              key={curve.gear}
              d={pathFor(curve.points)}
              fill="none"
              stroke={curve.active ? 'var(--brand)' : 'var(--text3)'}
              strokeWidth={curve.active ? 2.4 : 1.2}
              opacity={curve.active ? 1 : 0.7}
            />
          ) : null,
        )}
        {operatingRate && operatingRate > 0 && operatingPsi && operatingPsi > 0 ? (
          <circle
            cx={x(operatingRate)}
            cy={y(operatingPsi)}
            r={5}
            fill="var(--brand)"
            stroke="#fff"
            strokeWidth={1.5}
          />
        ) : null}
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={10} fill="var(--text2)">
          Rate (BPM)
        </text>
        <text
          x={12}
          y={H / 2}
          textAnchor="middle"
          fontSize={10}
          fill="var(--text2)"
          transform={`rotate(-90 12 ${H / 2})`}
        >
          Pressure (PSI)
        </text>
      </svg>
      <div className="pump-curve-legend">
        <span>
          <i className="pump-curve-swatch brand" /> Selected gear HHP / PSI limit
        </span>
        <span>
          <i className="pump-curve-swatch blue" /> Fluid-end max PSI
        </span>
        <span>
          <i className="pump-curve-swatch red" /> Rod-load max PSI
        </span>
        <span>
          <i className="pump-curve-swatch dot" /> Operating point
        </span>
      </div>
    </div>
  );
}
