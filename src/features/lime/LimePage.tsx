import { useState } from 'react';
import { ToolCard } from '../../components/tools/ToolCard';
import { ToolSection } from '../../components/tools/ToolSection';
import { NumField, ResultTile } from '../../components/ui/NumField';
import { useExample } from '../../hooks/useExample';
import { useNum } from '../../hooks/useNum';
import { DASH, allFilled, fmtInt, fmtNum, safeDiv, showWhen } from '../../lib/numeric';
import { ANALOG_DEVICES } from '../shared/fieldData';
import { LIME_CATEGORIES, LIME_TOOLS } from './tools';

const TAB = 'lime';

const HARDWARE_K_FACTORS: { name: string; k: number }[] = [
  { name: 'Waukesha 6', k: 0.0164 },
  { name: 'Waukesha 18', k: 0.058 },
  { name: 'Continental 2-CL6', k: 0.104 },
  { name: 'Gel micromotion', k: 0.01 },
  { name: 'Acrison', k: 0.079 },
  { name: 'Sand screw', k: 1.2 },
  { name: 'Turbine', k: 0.72 },
];

const K_PROFILES: { label: string; value: string }[] = [
  { label: 'Standard Flowmeter (850 K-Factor)', value: '850' },
  { label: 'Mag Meter (2500 K-Factor)', value: '2500' },
  { label: 'Custom Manual Vector', value: 'custom' },
];

export function LimePage() {
  // Correction vectors
  const scale = useNum();
  const fine = useNum('', { fallback: 1 });

  // K-profile
  const [profile, setProfile] = useState('');
  const customK = useNum();
  const freq = useNum();

  // Analog 4-20mA
  const [deviceIdx, setDeviceIdx] = useState(0);
  const rawMa = useNum();
  const analogMin = useNum('', { allowNegative: true });
  const analogMax = useNum('', { allowNegative: true });
  const analogFine = useNum('', { fallback: 1 });

  // Transducer
  const rating = useNum();
  const inputPsi = useNum();
  const inputMa = useNum();

  // Freq pinion
  const fcHz = useNum();
  const fcTeeth = useNum();
  const fcRatio = useNum();

  // K recal
  const krOld = useNum();
  const krMicro = useNum();
  const krMag = useNum();

  const exCorrection = useExample([
    [scale, '1'],
    [fine, '1'],
  ]);
  const exProfile = useExample(
    [
      [customK, '850'],
      [freq, '60'],
    ],
    () => setProfile('850'),
  );
  const exAnalog = useExample(
    [
      [rawMa, '12'],
      [analogMin, '0'],
      [analogMax, '100'],
      [analogFine, '1'],
    ],
    () => setDeviceIdx(0),
  );
  const exTransducer = useExample([
    [rating, '15000'],
    [inputPsi, '12000'],
    [inputMa, '14'],
  ]);
  const exFreq = useExample([
    [fcHz, '300'],
    [fcTeeth, '60'],
    [fcRatio, '2.5'],
  ]);
  const exRecal = useExample([
    [krOld, '850'],
    [krMicro, '10.5'],
    [krMag, '10'],
  ]);

  const multReady = allFilled(scale, fine);
  const mult = scale.num * fine.num;

  const appliedK = profile === 'custom' ? customK.num : parseFloat(profile) || 0;
  const kReady = (profile === 'custom' ? customK.filled : profile !== '') && appliedK > 0;
  const gpmReady = kReady && freq.filled;
  const gpm = (freq.num / appliedK) * 60;

  const scaledReady = allFilled(rawMa, analogMin, analogMax, analogFine);
  const scaled =
    (((analogMax.num - analogMin.num) / 16) * (rawMa.num - 4) + analogMin.num) * analogFine.num;

  const outMaReady = allFilled(rating, inputPsi) && rating.num > 0;
  const outMa = safeDiv(inputPsi.num, rating.num) * 16 + 4;
  const outPsiReady = allFilled(inputMa, rating);
  const outPsi = Math.max(0, (inputMa.num - 4) / 16) * rating.num;

  const pinionReady = allFilled(fcHz, fcTeeth) && fcTeeth.num > 0;
  const pinion = (fcHz.num * 60) / fcTeeth.num;
  const engineReady = pinionReady && fcRatio.filled;
  const engine = pinion * fcRatio.num;

  const newKReady = allFilled(krOld, krMicro, krMag) && krMag.num > 0;
  const newK = krOld.num * (krMicro.num / krMag.num);

  const onDeviceChange = (idx: number) => {
    setDeviceIdx(idx);
    const d = ANALOG_DEVICES[idx] || ANALOG_DEVICES[0];
    analogMin.set(String(d.min));
    analogMax.set(String(d.max));
  };

  return (
    <ToolSection
      tab={TAB}
      title="LIME Calibration"
      subtitle="Liquid Additive Metering Equipment scaling & correction"
      categories={LIME_CATEGORIES}
    >
      <ToolCard tool={LIME_TOOLS.correctionVectors} example={exCorrection}>
        <div className="flex gap-3 mb-3">
          <NumField label="Raw Meter Scale" field={scale} step="0.001" placeholder="e.g. 1.000" />
          <NumField label="Fine Calibration Factor" field={fine} step="0.001" />
        </div>
        <div className="brand-card flex justify-between items-center">
          <div>
            <div className="lbl" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Net System Multiplier
            </div>
            <div className="font-display" style={{ fontSize: 36, fontWeight: 900, color: '#fff' }}>
              {showWhen(multReady, mult, 3)}
            </div>
          </div>
          <span style={{ fontSize: 28, opacity: 0.2 }}>⚙</span>
        </div>
      </ToolCard>

      <ToolCard tool={LIME_TOOLS.kFactorProfile} example={exProfile}>
        <div className="mb-3">
          <label className="lbl">Active Meter Profile</label>
          <select
            className="field"
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
          >
            <option value="">Select profile…</option>
            {K_PROFILES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
        {profile === 'custom' && (
          <div className="mb-3">
            <NumField label="Custom K-Factor" field={customK} step="1" placeholder="e.g. 850" className="" />
          </div>
        )}
        <div className="flex gap-3 mb-3">
          <NumField label="Signal Frequency (HZ)" field={freq} step="0.1" placeholder="e.g. 60 Hz" />
          <ResultTile
            label="Applied K-Factor"
            value={kReady ? fmtNum(appliedK, 0) : DASH}
            emphasize
          />
        </div>
        <div className="surface-card text-center" style={{ padding: 20 }}>
          <div className="lbl" style={{ display: 'block', marginBottom: 8 }}>
            Calculated Throughput
          </div>
          <div className="font-display" style={{ fontSize: 48, fontWeight: 900 }}>
            {showWhen(gpmReady, gpm, 2)}
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text2)', marginBottom: 8 }}>
            GPM
          </div>
          <div style={{ fontSize: 10, color: 'var(--text2)', fontWeight: 500 }}>
            gpm = (Hz / K) × 60 — real-time flux from encoder pulse frequency.
          </div>
        </div>
      </ToolCard>

      <ToolCard tool={LIME_TOOLS.analogScaled} example={exAnalog}>
        <div className="grid-2 mb-3">
          <div>
            <label className="lbl">Device</label>
            <select
              className="field"
              value={deviceIdx}
              onChange={(e) => onDeviceChange(parseInt(e.target.value, 10))}
            >
              {ANALOG_DEVICES.map((d, i) => (
                <option key={d.label} value={i}>
                  {d.label} ({d.min}–{d.max})
                </option>
              ))}
            </select>
          </div>
          <NumField label="Raw mA" field={rawMa} step="0.1" placeholder="e.g. 12 mA" />
        </div>
        <div className="grid-3 mb-3">
          <NumField label="Min Scaled" field={analogMin} placeholder="e.g. 0" />
          <NumField label="Max Scaled" field={analogMax} placeholder="e.g. 15000" />
          <NumField label="Fine Adjust" field={analogFine} step="0.01" />
        </div>
        <ResultTile
          label="Scaled Value"
          value={showWhen(scaledReady, scaled, 1)}
          emphasize
          className="tile"
        />
      </ToolCard>

      <ToolCard tool={LIME_TOOLS.transducer} example={exTransducer}>
        <div className="mb-3">
          <NumField
            label="Transducer Rating (PSI)"
            field={rating}
            placeholder="e.g. 15000 psi"
            className=""
          />
        </div>
        <div className="grid-2 gap-3 mb-3">
          <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10 }}>
            <div className="lbl mb-2">Convert PSI → mA</div>
            <NumField
              label="Pressure (PSI)"
              field={inputPsi}
              placeholder="e.g. 12000 psi"
              className="mb-2"
            />
            <ResultTile
              label="Calculated Signal"
              value={showWhen(outMaReady, outMa, 2)}
              unit="mA"
              emphasize
              className="tile"
            />
          </div>
          <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10 }}>
            <div className="lbl mb-2">Convert mA → PSI</div>
            <NumField
              label="Signal (mA)"
              field={inputMa}
              step="0.1"
              placeholder="e.g. 14 mA"
              className="mb-2"
            />
            <ResultTile
              label="Calculated Pressure"
              value={outPsiReady ? fmtInt(outPsi) : DASH}
              unit="PSI"
              emphasize
              className="tile"
            />
          </div>
        </div>
      </ToolCard>

      <ToolCard tool={LIME_TOOLS.freqPinion} example={exFreq}>
        <div className="grid-3 mb-3">
          <NumField label="Raw Freq (PUL/SEC)" field={fcHz} placeholder="e.g. 300 Hz" />
          <NumField label="Gear Teeth (PUL/REV)" field={fcTeeth} placeholder="e.g. 60" />
          <NumField label="Gear Ratio" field={fcRatio} step="0.1" placeholder="e.g. 2.5" />
        </div>
        <div className="flex gap-3">
          <ResultTile
            label="Pinion Speed"
            value={pinionReady ? fmtInt(pinion) : DASH}
            unit="RPM"
            emphasize
          />
          <ResultTile
            label="Engine Speed"
            value={engineReady ? fmtInt(engine) : DASH}
            unit="RPM"
          />
        </div>
      </ToolCard>

      <ToolCard tool={LIME_TOOLS.kRecal} example={exRecal}>
        <div className="grid-3 mb-3">
          <NumField label="Old K-Factor" field={krOld} placeholder="e.g. 850" />
          <NumField
            label="Micromotion Rate (GPM)"
            field={krMicro}
            step="0.1"
            placeholder="e.g. 10.5 GPM"
          />
          <NumField
            label="Mag Pickup Rate (GPM)"
            field={krMag}
            step="0.1"
            placeholder="e.g. 10 GPM"
          />
        </div>
        <ResultTile
          label="Recalibrated K-Factor"
          value={showWhen(newKReady, newK, 1)}
          emphasize
          className="tile"
        />
      </ToolCard>

      <ToolCard tool={LIME_TOOLS.hardwareMatrix}>
        <p style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 12 }}>
          Typical k-factors for common LIME / metering hardware (reference).
        </p>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>Device</th>
                <th className="tbl-right">Typical K-Factor</th>
              </tr>
            </thead>
            <tbody>
              {HARDWARE_K_FACTORS.map((row) => (
                <tr key={row.name}>
                  <td
                    style={{
                      padding: '9px 4px',
                      fontSize: 13,
                      fontWeight: 600,
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    {row.name}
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
                    {row.k}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ToolCard>
    </ToolSection>
  );
}
