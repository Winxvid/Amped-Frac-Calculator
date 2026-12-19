import { useMemo, useState } from 'react';
import { F } from '../../lib/formulas';
import { DASH, allFilled, fmtInt, safeDiv, showWhen } from '../../lib/numeric';
import { useNum } from '../../hooks/useNum';
import { useExample } from '../../hooks/useExample';
import { ToolCard } from '../../components/tools/ToolCard';
import { ToolSection } from '../../components/tools/ToolSection';
import { NumField, ResultTile } from '../../components/ui/NumField';
import {
  ACRONYMS_DATA,
  FIELD_CONSTANTS,
  HOSE_FACTORS,
  TUBULAR_DATA,
  UNIT_CATEGORIES,
  UNIT_CONVERSIONS_SECTION1,
} from './data';
import { MATH_CATEGORIES, MATH_TOOLS } from './tools';

const TAB = 'math';

/**
 * Phase 3 — Pure React Math section (Fundamental Math tools).
 */
export function MathPage() {
  // Unit converter
  const [convCat, setConvCat] = useState('Volume');
  const convVal = useNum();
  const [convFrom, setConvFrom] = useState('BBL');
  const [convTo, setConvTo] = useState('GAL');

  // Force
  const forcePsi = useNum();
  const forceArea = useNum();

  // Velocity
  const velRate = useNum();
  const velId = useNum();

  // Hose
  const [hoseSize, setHoseSize] = useState('');
  const hoseId = useNum();
  const hoseLen = useNum();

  // Geometry
  const rectL = useNum();
  const rectH = useNum();
  const [circMode, setCircMode] = useState<'d' | 'r'>('d');
  const circD = useNum();
  const tankL = useNum();
  const tankW = useNum();
  const tankH = useNum();
  const cylD = useNum();
  const cylL = useNum();

  // Capacity reverse
  const capBbl = useNum();
  const capFt = useNum();

  // Search
  const [acronymQ, setAcronymQ] = useState('');
  const [unitRefQ, setUnitRefQ] = useState('');

  const exConv = useExample([[convVal, '1']]);
  const exForce = useExample([
    [forcePsi, '5000'],
    [forceArea, '12.566'],
  ]);
  const exVel = useExample([
    [velRate, '60'],
    [velId, '4'],
  ]);
  const exHose = useExample(
    [
      [hoseId, '4'],
      [hoseLen, '50'],
    ],
    () => setHoseSize('4'),
  );
  const exRect = useExample([
    [rectL, '24'],
    [rectH, '12'],
  ]);
  const exCirc = useExample([[circD, '6']]);
  const exTank = useExample([
    [tankL, '48'],
    [tankW, '24'],
    [tankH, '24'],
  ]);
  const exCyl = useExample([
    [cylD, '6'],
    [cylL, '100'],
  ]);
  const exCap = useExample([
    [capBbl, '500'],
    [capFt, '10000'],
  ]);

  const cat = UNIT_CATEGORIES[convCat] || UNIT_CATEGORIES.Volume;

  // Reset from/to when category changes
  const onCatChange = (c: string) => {
    setConvCat(c);
    const u = UNIT_CATEGORIES[c]?.units || [];
    setConvFrom(u[0] || '');
    setConvTo(u[1] || u[0] || '');
  };

  const convResult = useMemo(
    () => F.convertUnit(convVal.num, convCat, convFrom, convTo, UNIT_CATEGORIES),
    [convVal.num, convCat, convFrom, convTo],
  );
  const convToLbl = (cat.labels[convTo] || convTo || '').split(' ')[0];

  const forceReady = allFilled(forcePsi, forceArea);
  const forceLbs = forcePsi.num * forceArea.num;
  const velReady = allFilled(velRate, velId) && velId.num > 0;
  const velFps = F.ironVel(velRate.num, velId.num);

  const hoseCustom = hoseSize === 'custom';
  const hoseFactor = useMemo(() => {
    if (hoseCustom) {
      const area = Math.PI * Math.pow(hoseId.num / 2, 2);
      return (area * 12) / 231;
    }
    return HOSE_FACTORS[hoseSize] ?? 0;
  }, [hoseCustom, hoseSize, hoseId.num]);
  const hoseReady =
    hoseLen.filled && hoseSize !== '' && (!hoseCustom || hoseId.filled);
  const hoseGal = hoseFactor * hoseLen.num;

  const rectReady = allFilled(rectL, rectH);
  const rectIn2 = rectL.num * rectH.num;
  const circReady = circD.filled;
  const circRadius = circMode === 'r' ? circD.num : circD.num / 2;
  const circArea =
    circMode === 'r' ? Math.PI * circD.num * circD.num : F.circleArea(circD.num);
  const tankReady = allFilled(tankL, tankW, tankH);
  const tankIn3 = tankL.num * tankW.num * tankH.num;
  const tankGal = tankIn3 / 231;
  const cylReady = allFilled(cylD, cylL);
  const cylIn3 = F.cylVol(cylD.num, cylL.num);

  const capReady = allFilled(capBbl, capFt) && capFt.num > 0;
  const capFactor = safeDiv(capBbl.num * 42, capFt.num);

  const acronyms = useMemo(() => {
    const q = acronymQ.trim().toLowerCase();
    if (!q) return ACRONYMS_DATA;
    return ACRONYMS_DATA.filter(
      (a) =>
        a.abbr.toLowerCase().includes(q) || a.name.toLowerCase().includes(q),
    );
  }, [acronymQ]);

  const unitRefs = useMemo(() => {
    const q = unitRefQ.trim().toLowerCase();
    if (!q) return UNIT_CONVERSIONS_SECTION1;
    return UNIT_CONVERSIONS_SECTION1.filter(
      (r) =>
        r.unit.toLowerCase().includes(q) ||
        r.symbol.toLowerCase().includes(q) ||
        r.conv.toLowerCase().includes(q),
    );
  }, [unitRefQ]);

  return (
    <ToolSection
      tab={TAB}
      title="Fundamental Math"
      categories={MATH_CATEGORIES}
    >
      {/* PEMDAS */}
      <ToolCard
        tool={MATH_TOOLS.pemdas}
        badge={
          <span className="badge badge-green" style={{ fontSize: 11 }}>
            Remember PEMDAS
          </span>
        }
      >
        <div className="grid-2 gap-2 mb-1">
          {[
            ['1', 'Parentheses', '( ) Bracketed operations first'],
            ['2', 'Exponents & Roots', 'x², √x, powers & roots'],
            ['3', 'Multiplication & Division', '× and ÷ left to right'],
            ['4', 'Addition & Subtraction', '+ and − left to right'],
          ].map(([n, t, d]) => (
            <div
              key={n}
              className="surface-card flex items-center gap-3"
              style={{ padding: '10px 14px' }}
            >
              <div
                className="font-display"
                style={{
                  fontSize: 20,
                  fontWeight: 900,
                  color: 'var(--brand)',
                  width: 24,
                }}
              >
                {n}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{t}</div>
                <div style={{ fontSize: 11, color: 'var(--text2)' }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </ToolCard>

      {/* Unit converter */}
      <ToolCard tool={MATH_TOOLS.converter} example={exConv}>
        <div className="mb-3">
          <label className="lbl">Dimension Category</label>
          <select
            className="field"
            value={convCat}
            onChange={(e) => onCatChange(e.target.value)}
          >
            <option value="Volume">Volume (bbl, gal, ft³, in³, m³)</option>
            <option value="Density">Density (lbs/gal, g/ml, kg/m³, lb/ft³)</option>
            <option value="Weight">Weight (lb, kg)</option>
            <option value="Length">Length (ft, in)</option>
            <option value="Concentration">Concentration (ppt, g/L)</option>
          </select>
        </div>
        <div className="flex gap-3 mb-3">
          <NumField label="Value" field={convVal} placeholder="e.g. 10" />
          <div className="flex-1">
            <label className="lbl">From</label>
            <select
              className="field"
              value={convFrom}
              onChange={(e) => setConvFrom(e.target.value)}
            >
              {cat.units.map((u) => (
                <option key={u} value={u}>
                  {cat.labels[u] || u}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="lbl">To</label>
            <select
              className="field"
              value={convTo}
              onChange={(e) => setConvTo(e.target.value)}
            >
              {cat.units.map((u) => (
                <option key={u} value={u}>
                  {cat.labels[u] || u}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="brand-card flex justify-between items-center">
          <div>
            <div className="lbl" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Converted Result
            </div>
            <div
              className="font-display"
              style={{ fontSize: 32, fontWeight: 900, color: '#fff' }}
            >
              {showWhen(convVal.filled, convResult, 4)}
            </div>
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: 'rgba(255,255,255,0.4)',
            }}
          >
            {convToLbl}
          </div>
        </div>
      </ToolCard>

      <ToolCard
        tool={MATH_TOOLS.force}
        example={exForce}
        formula="Formula: Force (lbs) = Pressure (psi) × Surface Area (in²)"
      >
        <div className="flex gap-3 mb-3">
          <NumField label="Pressure (PSI)" field={forcePsi} placeholder="e.g. 5000 psi" />
          <NumField
            label="Surface Area (IN²)"
            field={forceArea}
            step="0.001"
            placeholder="e.g. 12.566 in²"
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Total Force (LBS)"
            value={forceReady ? fmtInt(forceLbs) : DASH}
            emphasize
          />
          <ResultTile
            label="Force (KIPS / 1000 lbs)"
            value={showWhen(forceReady, forceLbs / 1000, 2)}
          />
        </div>
      </ToolCard>

      <ToolCard
        tool={MATH_TOOLS.velocity}
        example={exVel}
        formula="Formula: Fluid Velocity = Rate / (π × R²)"
      >
        <div className="flex gap-3 mb-3">
          <NumField
            label="Rate (BPM)"
            field={velRate}
            step="0.1"
            placeholder="e.g. 60 BPM"
          />
          <NumField
            label="Pipe Inner Diameter (IN)"
            field={velId}
            step="0.01"
            placeholder="e.g. 4 in"
          />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Velocity"
            value={showWhen(velReady, velFps, 2)}
            unit="FT/S"
            emphasize
          />
          <ResultTile
            label="Velocity"
            value={velReady ? fmtInt(velFps * 60) : DASH}
            unit="FT/MIN"
          />
        </div>
      </ToolCard>

      <ToolCard
        tool={MATH_TOOLS.hose}
        example={exHose}
        formula="Volume of Cylinder = πR² × Length. Standard hose benchmarks:"
      >
        <div className="grid-2 gap-2 mb-3">
          {[
            ['1 in Hose', '0.0408'],
            ['2 in Hose', '0.1632'],
            ['4 in Hose', '0.6528'],
            ['8 in Hose', '2.6100'],
          ].map(([lab, v]) => (
            <div key={lab} className="surface-card">
              <div className="lbl">{lab}</div>
              <div
                className="font-display"
                style={{ fontSize: 15, fontWeight: 800, color: 'var(--brand)' }}
              >
                {v}{' '}
                <span style={{ fontSize: 10, color: 'var(--text2)' }}>
                  gals/ft
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-3 mb-3">
          <div className="flex-1">
            <label className="lbl">Hose Size</label>
            <select
              className="field"
              value={hoseSize}
              onChange={(e) => setHoseSize(e.target.value)}
            >
              <option value="">Select hose size</option>
              <option value="1">1 in Hose (0.0408 gal/ft)</option>
              <option value="2">2 in Hose (0.1632 gal/ft)</option>
              <option value="4">4 in Hose (0.6528 gal/ft)</option>
              <option value="8">8 in Hose (2.6100 gal/ft)</option>
              <option value="custom">Custom ID</option>
            </select>
          </div>
          {hoseCustom ? (
            <NumField
              label="Custom ID (IN)"
              field={hoseId}
              step="0.01"
              placeholder="e.g. 4 in"
            />
          ) : null}
          <NumField label="Length (FT)" field={hoseLen} placeholder="e.g. 50 ft" />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Hose Volume"
            value={showWhen(hoseReady, hoseGal, 2)}
            unit="GAL"
            emphasize
          />
          <ResultTile
            label="Hose Volume"
            value={showWhen(hoseReady, hoseGal / 42, 2)}
            unit="BBL"
          />
        </div>
      </ToolCard>

      <ToolCard tool={MATH_TOOLS.rectangle} example={exRect}>
        <div className="flex gap-3 mb-3">
          <NumField label="Length (IN)" field={rectL} placeholder="e.g. 24 in" />
          <NumField label="Height (IN)" field={rectH} placeholder="e.g. 12 in" />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Area"
            value={rectReady ? fmtInt(rectIn2) : DASH}
            unit="IN²"
          />
          <ResultTile
            label="Area"
            value={showWhen(rectReady, rectIn2 / 144, 2)}
            unit="FT²"
            emphasize
          />
        </div>
      </ToolCard>

      <ToolCard tool={MATH_TOOLS.circle} example={exCirc}>
        <div className="flex justify-between items-center mb-3">
          <label className="lbl" style={{ margin: 0 }}>
            {circMode === 'd' ? 'Diameter (IN)' : 'Radius (IN)'}
          </label>
          <div className="flex gap-1">
            <button
              type="button"
              className={`quick-btn${circMode === 'd' ? ' sel' : ''}`}
              onClick={() => setCircMode('d')}
            >
              Diameter
            </button>
            <button
              type="button"
              className={`quick-btn${circMode === 'r' ? ' sel' : ''}`}
              onClick={() => setCircMode('r')}
            >
              Radius
            </button>
          </div>
        </div>
        <div className="mb-3">
          <NumField
            label={circMode === 'd' ? 'Diameter (IN)' : 'Radius (IN)'}
            field={circD}
            step="0.001"
            placeholder="e.g. 6 in"
            className=""
          />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Radius" value={showWhen(circReady, circRadius, 4)} unit="IN" />
          <ResultTile
            label="Area"
            value={showWhen(circReady, circArea, 4)}
            unit="IN²"
            emphasize
          />
        </div>
      </ToolCard>

      <ToolCard tool={MATH_TOOLS.tank} example={exTank}>
        <div className="grid-3 mb-3">
          <NumField label="Length (IN)" field={tankL} placeholder="e.g. 48 in" className="" />
          <NumField label="Width (IN)" field={tankW} placeholder="e.g. 24 in" className="" />
          <NumField label="Height (IN)" field={tankH} placeholder="e.g. 24 in" className="" />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Volume" value={tankReady ? fmtInt(tankIn3) : DASH} unit="IN³" />
          <ResultTile label="Volume" value={showWhen(tankReady, tankGal, 2)} unit="GAL" />
          <ResultTile
            label="Volume"
            value={showWhen(tankReady, tankGal / 42, 2)}
            unit="BBL"
            emphasize
          />
        </div>
      </ToolCard>

      <ToolCard tool={MATH_TOOLS.cylinder} example={exCyl}>
        <div className="flex gap-3 mb-3">
          <NumField
            label="Diameter (IN)"
            field={cylD}
            step="0.001"
            placeholder="e.g. 6 in"
          />
          <NumField label="Length (IN)" field={cylL} placeholder="e.g. 100 in" />
        </div>
        <div className="flex gap-3 mb-3">
          <ResultTile label="Volume (in³)" value={showWhen(cylReady, cylIn3, 4)} />
          <ResultTile
            label="Volume (ft³)"
            value={showWhen(cylReady, cylIn3 / 1728, 6)}
            emphasize
          />
        </div>
        <div className="flex gap-3">
          <ResultTile label="Volume (gal)" value={showWhen(cylReady, cylIn3 / 231, 4)} />
          <ResultTile
            label="Volume (bbl)"
            value={showWhen(cylReady, cylIn3 / 231 / 42, 4)}
            emphasize
          />
        </div>
      </ToolCard>

      <ToolCard tool={MATH_TOOLS.capacity} example={exCap}>
        <div className="flex gap-3 mb-3">
          <NumField label="Total Barrels" field={capBbl} placeholder="e.g. 500 bbl" />
          <NumField label="Depth (FT)" field={capFt} placeholder="e.g. 10000 ft" />
        </div>
        <ResultTile
          label="Capacity Factor"
          value={showWhen(capReady, capFactor, 4)}
          unit="GAL/FT"
          emphasize
          className="tile"
        />
      </ToolCard>

      <ToolCard tool={MATH_TOOLS.casing}>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>Casing</th>
                <th className="tbl-right">ID (IN)</th>
                <th className="tbl-right">GAL/FT</th>
              </tr>
            </thead>
            <tbody>
              {TUBULAR_DATA.map((t) => (
                <tr key={t.type}>
                  <td
                    style={{
                      padding: '9px 4px',
                      fontSize: 13,
                      fontWeight: 600,
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    {t.type}
                  </td>
                  <td
                    className="tbl-right"
                    style={{
                      padding: '9px 4px',
                      fontSize: 13,
                      borderBottom: '1px solid var(--border)',
                      fontFamily: 'monospace',
                    }}
                  >
                    {t.id.toFixed(3)}
                  </td>
                  <td
                    className="tbl-right"
                    style={{
                      padding: '9px 4px',
                      fontSize: 13,
                      fontWeight: 900,
                      color: 'var(--brand)',
                      borderBottom: '1px solid var(--border)',
                      fontFamily: 'monospace',
                    }}
                  >
                    {t.factor.toFixed(4)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ToolCard>

      <ToolCard tool={MATH_TOOLS.constants}>
        <div className="tbl-wrap">
          <table className="tbl">
            <tbody>
              {FIELD_CONSTANTS.map(([k, v]) => (
                <tr key={k}>
                  <td
                    style={{
                      padding: '9px 4px',
                      fontSize: 13,
                      fontWeight: 600,
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    {k}
                  </td>
                  <td
                    style={{
                      padding: '9px 4px',
                      fontSize: 13,
                      fontWeight: 900,
                      color: 'var(--brand)',
                      textAlign: 'right',
                      borderBottom: '1px solid var(--border)',
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {v}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ToolCard>

      <ToolCard
        tool={MATH_TOOLS.unitRef}
        badge={
          <span className="badge badge-green" style={{ fontSize: 11 }}>
            25 Standard Values
          </span>
        }
      >
        <div className="mb-3">
          <input
            type="text"
            className="field"
            placeholder="Search units…"
            value={unitRefQ}
            onChange={(e) => setUnitRefQ(e.target.value)}
          />
        </div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>Unit</th>
                <th>Symbol</th>
                <th className="tbl-right">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {unitRefs.map((r, i) => (
                <tr key={`${r.unit}-${r.conv}-${i}`}>
                  <td style={{ fontWeight: 600 }}>{r.unit}</td>
                  <td>{r.symbol}</td>
                  <td className="tbl-right" style={{ fontWeight: 700 }}>
                    {r.conv}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ToolCard>

      <ToolCard
        tool={MATH_TOOLS.acronyms}
        badge={
          <span className="badge badge-green" style={{ fontSize: 11 }}>
            Section 1 Reference
          </span>
        }
      >
        <div className="mb-3">
          <input
            type="text"
            className="field"
            placeholder="Search acronyms…"
            value={acronymQ}
            onChange={(e) => setAcronymQ(e.target.value)}
          />
        </div>
        <div className="grid-2 gap-2">
          {acronyms.map((a) => (
            <div key={a.abbr} className="surface-card">
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 900,
                  color: 'var(--brand)',
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                {a.abbr}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>
                {a.name}
              </div>
            </div>
          ))}
        </div>
      </ToolCard>
    </ToolSection>
  );
}
