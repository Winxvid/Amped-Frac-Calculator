import type { FieldBulletin } from '../types';

export const HYDRATION_BULLETIN: FieldBulletin = {
  id: 'hydration',
  section: 'hydration',
  level: 'experienced',
  topic: 'hydration',
  sectionLabel: 'Hydration',
  title: 'Rules of Four, LGA Automation & Tub Hydration',
  subtitle: 'LGA, PPT, viscosity, tub residence time, and mid-stage gel tote swaps',
  readMinutes: 5,
  accent: '#3730a3',
  accentSoft: '#e0e7ff',
  tldr: [
    'Rules of Four: PPT = LGA GPT × 4, and lb system ≈ viscosity (cP) + 4.',
    'LGA GPM = clean BPM × 0.042 × LGA setpoint. Guar auger RPM = (BPM × 0.042 × PPT) ÷ PPR.',
    'Residence time (min) = working tub volume ÷ clean rate. A short tub at high rate never fully hydrates.',
  ],
  concepts: [
    'Liquid gel additive (LGA) carries about 4 lb of guar per gallon. That is the Rules of Four: a 6.0 GPT LGA setpoint is a 24 PPT (24 lb/1,000 gal) system.',
    'A common viscosity rule of thumb is lb system ≈ target viscosity + 4. An 18 cP target is about a 22 lb system. Treat this as a field check, not a lab rheology report.',
    'Dry gel pounds to pre-gel a tub = tub barrels × 0.042 × PPT. LGA gallons for the same job = dry pounds ÷ 4.',
    'Hydration time in minutes = working tub volume ÷ clean rate. Working volume = tub capacity × level %. At 65 BPM a 170 bbl tub turns over in about 2.6 minutes.',
    'To raise tub viscosity, gel needed (lb) ≈ tub bbl × 0.042 × (target cP − current cP), using the same +4 / −4 rule of thumb.',
    'A 750-gal gel tote straps at 12.33 gal/in. Mid-stage swaps use the same two-tote arithmetic as chemical totes.',
  ],
  examples: [
    {
      id: 'hyd-rules-of-four',
      title: 'Rules of Four: LGA, PPT, and viscosity',
      scenario:
        'The LGA setpoint is 6.0 GPT. Separately, the treater wants 18 cP gel. Convert both with the Rules of Four.',
      formula: 'PPT = LGA GPT × 4. Lb system ≈ target cP + 4. LGA GPT = PPT ÷ 4.',
      steps: [
        { label: 'Step 1 — PPT from LGA', detail: '6.0 GPT × 4 = 24 PPT.' },
        { label: 'Step 2 — Lb system from viscosity', detail: '18 cP + 4 = 22 lb system.' },
        { label: 'Step 3 — LGA for a 16 lb system', detail: '16 ÷ 4 = 4.0 GPT LGA.' },
      ],
      answer: '6.0 GPT LGA = 24 PPT; 18 cP ≈ 22 lb; 16 lb = 4.0 GPT LGA',
    },
    {
      id: 'hyd-tub-pregel',
      title: 'Pre-gel a hydration tub',
      scenario:
        'A 180 bbl tub must be pre-gelled to a 24 lb system. How many pounds of dry gel, and how many gallons of LGA, does that take?',
      formula: 'Dry gel (lb) = Tub bbl × 0.042 × PPT. LGA (gal) = dry lb ÷ 4.',
      steps: [
        { label: 'Step 1 — Thousand gallons in the tub', detail: '180 × 0.042 = 7.56.' },
        { label: 'Step 2 — Dry gel', detail: '7.56 × 24 = 181.44 lb.' },
        { label: 'Step 3 — LGA equivalent', detail: '181.44 ÷ 4 = 45.36 gal LGA.' },
      ],
      answer: '181.44 lb dry gel, or 45.36 gal LGA',
    },
    {
      id: 'hyd-residence-lga',
      title: 'Residence time and LGA GPM',
      scenario:
        'The tub holds 170 bbl and the job is pumping 65 BPM clean. LGA is set at 6.0 GPT. Find hydration time and the LGA pump rate.',
      formula: 'Time (min) = Tub bbl ÷ Clean BPM. LGA GPM = BPM × 0.042 × GPT.',
      steps: [
        { label: 'Step 1 — Residence time', detail: '170 ÷ 65 = 2.615 min.' },
        { label: 'Step 2 — LGA rate', detail: '65 × 0.042 × 6.0 = 16.38 GPM.' },
      ],
      answer: '2.62 min residence time; 16.38 GPM LGA',
    },
    {
      id: 'hyd-auger-visc',
      title: 'Guar auger RPM and viscing up a tub',
      scenario:
        'Hydration rate is 35 BPM on a 24 lb system with guar PPR of 3.0 lb/rev. Later, a 150 bbl tub must rise from 12 cP to 20 cP. Find auger RPM and gel to add.',
      formula:
        'Auger RPM = (BPM × 0.042 × PPT) ÷ PPR. Gel to add (lb) ≈ tub bbl × 0.042 × ΔcP.',
      steps: [
        { label: 'Step 1 — Dry gel rate', detail: '35 × 0.042 × 24 = 35.28 lb/min.' },
        { label: 'Step 2 — Auger RPM', detail: '35.28 ÷ 3.0 = 11.76 RPM.' },
        { label: 'Step 3 — Viscosity gap', detail: '20 − 12 = 8 cP.' },
        { label: 'Step 4 — Gel to add', detail: '150 × 0.042 × 8 = 50.4 lb.' },
      ],
      answer: '11.76 RPM guar auger; add about 50.4 lb gel to the tub',
    },
  ],
  troubleshooting: [
    {
      see: 'Viscosity is low at the blender while LGA GPM looks right',
      cause: 'Residence time too short, tub level too low, cold water, or guar not wetting',
      action: 'Raise working tub level if the design allows, confirm water temperature, and check that LGA is actually entering the tub.',
    },
    {
      see: 'Guar auger RPM is hunting',
      cause: 'PPR not calibrated, bridging in the hopper, or hydration rate swinging',
      action: 'Hold a steady hydration rate, confirm PPR, and watch lb/min against BPM × 0.042 × PPT.',
    },
    {
      see: 'Gel tote strap drops faster than LGA GPM predicts',
      cause: 'Wrong tote factor, leak, or the pump is pulling two totes at once',
      action: 'Re-strap, isolate one tote, and compare gallons used to GPM × minutes.',
    },
  ],
  safety: [
    {
      tone: 'amber',
      title: 'Dust and slips around dry gel',
      body: 'Guar dust is a slip and inhalation hazard. Keep hopper lids closed and clean spills before they get wet.',
    },
    {
      tone: 'red',
      title: 'Do not run a dry tub at rate',
      body: 'A low tub at high clean rate collapses residence time and can send unhydrated gel to the pumps. Hold rate or stop and rebuild level per the SOP.',
    },
  ],
  calculatorLinks: [
    { label: 'Open Hydration calculators', tab: 'hydration' },
    { label: 'Rules of Four Converter', tab: 'hydration', toolId: 'hydration__rules-of-four-converter' },
    { label: 'LGA Rate', tab: 'hydration', toolId: 'hydration__liquid-gel-automation-lga-rate' },
  ],
  keywords:
    'hydration lga ppt rules of four viscosity tub residence guar auger rpm tote swap gel',
};
