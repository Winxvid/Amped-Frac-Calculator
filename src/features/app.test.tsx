import { describe, expect, it } from 'vitest';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '../App';
import { ALL_TOOLS, searchTools } from './toolCatalog';
import { SETTINGS_KEY, FAVORITES_KEY, RECENT_TOOLS_KEY } from '../lib/constants';
import { STAGE_STORAGE_KEY } from '../lib/stage';

function renderApp(profileId: 'default' | 'amped' | 'liberty' | 'nextier' = 'default') {
  localStorage.setItem(
    SETTINGS_KEY,
    JSON.stringify({ profileId, onboardingComplete: true, colorMode: 'light' }),
  );
  return render(<App />);
}

const section = (tab: string) => document.getElementById(`s-${tab}`) as HTMLElement;
const cards = (root: ParentNode) => [...root.querySelectorAll<HTMLElement>('.tool-card')];
const TABS = ['math', 'sand', 'chem', 'hydration', 'blender', 'lime', 'wellbore', 'hp'];
const BAD = /NaN|Infinity|undefined/;

function expandAll(root: HTMLElement) {
  root
    .querySelectorAll<HTMLElement>('.tool-card-head[aria-expanded="false"]')
    .forEach((h) => fireEvent.click(h));
}

describe('tool catalog', () => {
  it('has unique ids, subtitles, keywords and a known category for every tool', () => {
    const ids = ALL_TOOLS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ALL_TOOLS.length).toBeGreaterThan(80);
    for (const t of ALL_TOOLS) {
      expect(t.subtitle.length).toBeGreaterThan(5);
      expect(t.keywords.length).toBeGreaterThan(0);
      expect(t.id.startsWith(`${t.tab}__`)).toBe(true);
    }
    expect(new Set(ALL_TOOLS.map((t) => t.tab))).toEqual(new Set(TABS));
  });

  it('keeps the persisted ids of existing favorites stable', () => {
    const ids = new Set(ALL_TOOLS.map((t) => t.id));
    for (const id of [
      'hp__high-rate-gear-optimizer',
      'hp__field-management-notes',
      'sand__sand-ramp-calculator',
      'chem__batch-config',
    ]) {
      expect(ids.has(id)).toBe(true);
    }
  });

  it('searches by tool name, subtitle and field keywords / acronyms', () => {
    const find = (q: string) => searchTools(q, { isAmped: false }).map((t) => t.id);
    expect(find('strap').some((id) => id.startsWith('chem__'))).toBe(true);
    expect(find('tote').some((id) => id.startsWith('chem__'))).toBe(true);
    expect(find('HCl').some((id) => id.startsWith('chem__'))).toBe(true);
    expect(find('GPT').length).toBeGreaterThan(0);
    expect(find('PPA').some((id) => id.startsWith('sand__'))).toBe(true);
    expect(find('BHP').length).toBeGreaterThan(0);
    expect(find('auger').some((id) => id.startsWith('sand__'))).toBe(true);
    expect(find('')).toEqual([]);
    expect(find('zzzzqqq')).toEqual([]);
  });

  it('hides Amped-only tools from other profiles in global search', () => {
    const off = searchTools('gear', { isAmped: false }).map((t) => t.id);
    const on = searchTools('gear', { isAmped: true }).map((t) => t.id);
    expect(off).not.toContain('hp__high-rate-gear-optimizer');
    expect(on).toContain('hp__high-rate-gear-optimizer');
    expect(searchTools('gear assignment', { isAmped: true }).map((t) => t.id)).toContain(
      'hp__high-rate-gear-optimizer',
    );
  });
});

describe('collapsible cards', () => {
  it('every card starts collapsed on all 8 sections', () => {
    renderApp();
    for (const tab of TABS) {
      const list = cards(section(tab));
      expect(list.length, tab).toBeGreaterThan(0);
      for (const c of list) {
        expect(c.querySelector('.tool-card-head')?.getAttribute('aria-expanded')).toBe('false');
        expect(c.querySelector('.tool-card-body')).toBeNull();
        expect(c.querySelector('.tool-subtitle')?.textContent?.length).toBeGreaterThan(0);
        expect(c.querySelector('.fav-heart')).not.toBeNull();
      }
    }
  });

  it('tapping the header expands and collapses; the heart does not toggle', () => {
    renderApp();
    const card = cards(section('chem'))[0];
    const head = card.querySelector('.tool-card-head') as HTMLElement;
    fireEvent.click(head);
    expect(head.getAttribute('aria-expanded')).toBe('true');
    expect(card.querySelector('.tool-card-body')).not.toBeNull();
    fireEvent.click(card.querySelector('.fav-heart') as HTMLElement);
    expect(head.getAttribute('aria-expanded')).toBe('true');
    fireEvent.click(head);
    expect(head.getAttribute('aria-expanded')).toBe('false');
  });

  it('keeps cards in place when opening and closing them in every section', () => {
    localStorage.setItem(
      RECENT_TOOLS_KEY,
      JSON.stringify(ALL_TOOLS.filter((tool) => tool.tab === 'chem').slice(-3).map((tool) => tool.id)),
    );
    renderApp();
    for (const tab of TABS) {
      const list = cards(section(tab));
      const orders = list.map((card) => card.style.order);
      expect(orders.every((order) => order === '0'), tab).toBe(true);

      const head = list[list.length - 1].querySelector('.tool-card-head') as HTMLElement;
      fireEvent.click(head);
      expect(head.getAttribute('aria-expanded'), tab).toBe('true');
      expect(list.map((card) => card.style.order), tab).toEqual(orders);
      fireEvent.click(head);
      expect(head.getAttribute('aria-expanded'), tab).toBe('false');
      expect(list.map((card) => card.style.order), tab).toEqual(orders);
    }
  });

  it('renders only catalogued tools', () => {
    renderApp('amped');
    const known = new Set(ALL_TOOLS.map((t) => t.id));
    for (const c of cards(document.body)) expect(known.has(c.dataset.toolId as string)).toBe(true);
  });
});

describe('empty inputs and safe results', () => {
  it.each(TABS)('%s: no NaN/Infinity when empty, and none after Load example', (tab) => {
    renderApp('amped');
    const root = section(tab);
    expandAll(root);
    expect(root.textContent).not.toMatch(BAD);
    // no number input starts pre-filled
    // structural counts (not job data) may keep a starting value
    const structural = /Active Channels|# Augers/i;
    const filled = [...root.querySelectorAll<HTMLInputElement>('input[type="number"]')].filter(
      (i) => i.value !== '' && !structural.test(root.querySelector(`label[for="${i.id}"]`)?.textContent ?? ''),
    );
    expect(filled.map((i) => root.querySelector(`label[for="${i.id}"]`)?.textContent)).toEqual([]);

    root.querySelectorAll<HTMLElement>('.example-btn').forEach((b) => {
      if (b.textContent === 'Load example') fireEvent.click(b);
    });
    expandAll(root);
    expect(root.textContent).not.toMatch(BAD);
  });

  it('shows — in results until inputs are entered, then values', () => {
    renderApp();
    const root = section('chem');
    const card = cards(root).find((c) => c.dataset.toolId === 'chem__chemical-used-from-straps')!;
    fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
    expect(within(card).getByText('Chemical Used').parentElement?.textContent).toContain('—');
    fireEvent.click(within(card).getByText('Load example'));
    expect(card.querySelector('.sample-badge')).not.toBeNull();
    expect(within(card).getByText('Chemical Used').parentElement?.textContent).not.toContain('—');
    fireEvent.click(within(card).getByText('Clear example'));
    expect(within(card).getByText('Chemical Used').parentElement?.textContent).toContain('—');
  });

  it('treats a typed 0 as real input and never divides by it', () => {
    renderApp();
    const card = cards(section('chem')).find(
      (c) => c.dataset.toolId === 'chem__chemical-stage-variance',
    )!;
    fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
    fireEvent.change(within(card).getByLabelText(/Amount Pumped/), { target: { value: '500' } });
    fireEvent.change(within(card).getByLabelText(/Designed/), { target: { value: '0' } });
    expect(card.textContent).not.toMatch(BAD);
    expect(within(card).getByText('Variance').parentElement?.textContent).toContain('—');
    fireEvent.change(within(card).getByLabelText(/Designed/), { target: { value: '400' } });
    expect(within(card).getByText('Variance').parentElement?.textContent).toContain('25.0%');
  });

  it('flags negative input inline instead of showing 0', () => {
    renderApp();
    const card = cards(section('chem')).find(
      (c) => c.dataset.toolId === 'chem__chemical-used-from-straps',
    )!;
    fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
    const input = card.querySelector('input[type="number"]') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '-3' } });
    expect(within(card).getByRole('alert').textContent).toBe('Must be 0 or greater');
    expect(card.textContent).not.toMatch(BAD);
  });
});

describe('section search and category pills', () => {
  it('filters live by name / keyword and by category pill', () => {
    renderApp();
    const root = section('chem');
    const search = within(root).getByLabelText('Search tools in this section');
    const titles = () => cards(root).map((c) => c.dataset.toolLabel);

    const all = titles().length;
    fireEvent.change(search, { target: { value: 'strap' } });
    expect(titles().length).toBeGreaterThan(0);
    expect(titles().length).toBeLessThan(all);
    expect(titles()).toContain('Chemical Used from Straps');
    expect(titles()).not.toContain('Batch Config');

    fireEvent.change(search, { target: { value: 'hcl' } });
    expect(titles()).toContain('Acid Dilution (HCL)');

    fireEvent.change(search, { target: { value: 'qqqqzzzz' } });
    expect(titles()).toEqual([]);
    expect(within(root).getByText(/No tools match/)).toBeTruthy();

    fireEvent.click(within(root).getByText('Clear filters'));
    expect(titles().length).toBe(all);

    for (const label of ['All', 'Totes & Straps', 'Rates & GPT', 'Acid & Buffer', 'Tables']) {
      expect(within(root).getByRole('button', { name: label })).toBeTruthy();
    }
    fireEvent.click(within(root).getByRole('button', { name: 'Acid & Buffer' }));
    expect(titles().sort()).toEqual(
      ['Acid Dilution (HCL)', 'Buffer Needed', 'HCL Density & % Converter'].sort(),
    );
    fireEvent.click(within(root).getByRole('button', { name: 'All' }));
    expect(titles().length).toBe(all);
  });
});

describe('Home global search', () => {
  it('jumps to the matching calculator and expands it', () => {
    renderApp();
    const home = section('dashboard');
    const input = within(home).getByLabelText('Search all calculators');
    fireEvent.change(input, { target: { value: 'tote refill' } });
    const hit = within(home).getByRole('button', { name: /Tote Refill Count Calculator/ });
    fireEvent.click(hit);
    const card = document.querySelector(
      '[data-tool-id="chem__tote-refill-count-calculator"]',
    ) as HTMLElement;
    expect(card.querySelector('.tool-card-head')?.getAttribute('aria-expanded')).toBe('true');
    expect((input as HTMLInputElement).value).toBe('');
  });

  it('reveals a card even when the section filter was hiding it', () => {
    renderApp();
    const root = section('chem');
    fireEvent.change(within(root).getByLabelText('Search tools in this section'), {
      target: { value: 'qqqq' },
    });
    const home = section('dashboard');
    fireEvent.change(within(home).getByLabelText('Search all calculators'), {
      target: { value: 'buffer needed' },
    });
    fireEvent.click(within(home).getByRole('button', { name: /Buffer Needed/ }));
    const card = root.querySelector('[data-tool-id="chem__buffer-needed"]');
    expect(card?.querySelector('.tool-card-head')?.getAttribute('aria-expanded')).toBe('true');
  });

  it('does not offer Amped-only tools to other profiles', () => {
    renderApp('liberty');
    const home = section('dashboard');
    fireEvent.change(within(home).getByLabelText('Search all calculators'), {
      target: { value: 'gear' },
    });
    expect(within(home).queryByText('High-Rate Gear Optimizer')).toBeNull();
  });
});

describe('Amped-only gating', () => {
  it('HP optimizer only renders for the Amped profile', () => {
    const view = renderApp('nextier');
    expect(section('hp').querySelector('[data-tool-id="hp__high-rate-gear-optimizer"]')).toBeNull();
    view.unmount();
    renderApp('amped');
    expect(
      section('hp').querySelector('[data-tool-id="hp__high-rate-gear-optimizer"]'),
    ).not.toBeNull();
  });
});

describe('favorites', () => {
  it('floats favorites to the top and keeps them in localStorage + the Home card', () => {
    renderApp();
    const root = section('chem');
    const list = cards(root);
    const target = list[list.length - 1];
    const id = target.dataset.toolId as string;
    fireEvent.click(target.querySelector('.fav-heart') as HTMLElement);

    expect(target.style.order).toBe('-2000');
    expect(JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? '[]')[0].id).toBe(id);
    expect(
      within(document.getElementById('favorites-list') as HTMLElement).getByText(
        target.dataset.toolLabel as string,
      ),
    ).toBeTruthy();
    fireEvent.click(target.querySelector('.tool-card-head') as HTMLElement);
    expect(target.style.order).toBe('-2000');
    fireEvent.click(target.querySelector('.tool-card-head') as HTMLElement);
    expect(target.style.order).toBe('-2000');
  });
});

describe('Active Stage UI', () => {
  it('syncs shared values across sections and Clear / New Stage wipes them', () => {
    renderApp();
    const chemRate = (() => {
      const card = cards(section('chem')).find((c) => c.dataset.toolId === 'chem__batch-config')!;
      fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
      return within(card).getByLabelText(/Clean Rate/) as HTMLInputElement;
    })();
    fireEvent.change(chemRate, { target: { value: '72' } });

    const stage = JSON.parse(localStorage.getItem(STAGE_STORAGE_KEY) ?? '{}');
    expect(stage.cleanRate).toBe('72');
    expect(within(document.querySelector('.stage-bar') as HTMLElement).getByText(/1 shared value/)).toBeTruthy();

    // Another section's Clean Rate field is populated and badged "Linked"
    const hp = section('hp');
    expandAll(hp);
    const linked = [...hp.querySelectorAll<HTMLInputElement>('input')].filter((i) => i.value === '72');
    expect(linked.length).toBeGreaterThan(0);
    expect(within(hp).getAllByRole('button', { name: 'Linked' }).length).toBeGreaterThan(0);

    // wipe via the compact stage bar
    fireEvent.click(within(document.querySelector('.stage-bar') as HTMLElement).getByText(/Active Stage/));
    fireEvent.click(screen.getAllByRole('button', { name: 'Clear / New Stage' })[0]);
    act(() => {
      fireEvent.click(screen.getAllByRole('button', { name: 'Clear' })[0]);
    });
    expect(JSON.parse(localStorage.getItem(STAGE_STORAGE_KEY) ?? '{}').cleanRate).toBe('');
    expect(chemRate.value).toBe('');
  });
});

describe('Tank Strap Lookup', () => {
  const strapCard = () =>
    cards(section('chem')).find((c) => c.dataset.toolId === 'chem__tank-strap-lookup')!;

  it('is searchable by tank names and loads the National pull example', () => {
    renderApp();
    const root = section('chem');
    fireEvent.change(within(root).getByLabelText('Search tools in this section'), {
      target: { value: 'DAST' },
    });
    expect(cards(root).map((c) => c.dataset.toolLabel)).toContain('Tank Strap Lookup');

    fireEvent.change(within(root).getByLabelText('Search tools in this section'), {
      target: { value: '' },
    });
    const card = strapCard();
    fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
    fireEvent.click(within(card).getByText('Load example'));
    expect((within(card).getByLabelText('Tank') as HTMLSelectElement).value).toBe(
      'national-tank-500-bbl',
    );
    expect(within(card).getByText('Ending Strap').parentElement?.textContent).not.toContain('—');
    expect(within(card).getByText('Starting Volume').parentElement?.textContent).toMatch(/4,?119/);
    expect(card.textContent).not.toMatch(BAD);

    fireEvent.click(within(card).getByRole('tab', { name: /Start & End Strap/ }));
    expect(within(card).getByText('Volume Used').parentElement?.textContent).not.toContain('—');

    fireEvent.click(within(card).getByRole('button', { name: 'View Full Strap Chart' }));
    expect(card.querySelector('table')).not.toBeNull();
    expect(card.querySelector('table')?.textContent).toMatch(/4119/);
  });

  it('saves a custom chart from pasted rows and can delete it', () => {
    renderApp();
    const card = strapCard();
    fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
    fireEvent.click(within(card).getByRole('button', { name: '+ Add Custom Chart' }));
    fireEvent.change(within(card).getByLabelText('Tank name'), {
      target: { value: 'Pad tank' },
    });
    fireEvent.change(within(card).getByLabelText('Inch, gallons rows'), {
      target: { value: '0, 0\n10, 100\n20, 250' },
    });
    fireEvent.click(within(card).getByRole('button', { name: 'Save custom chart' }));
    expect((within(card).getByLabelText('Tank') as HTMLSelectElement).selectedOptions[0]?.textContent).toMatch(
      /Pad tank/,
    );
    fireEvent.click(within(card).getByRole('button', { name: '+ Add Custom Chart' }));
    fireEvent.click(within(card).getByRole('button', { name: 'Delete' }));
    expect((within(card).getByLabelText('Tank') as HTMLSelectElement).textContent).not.toMatch(
      /Pad tank/,
    );
  });
});

describe('Acid Dilution', () => {
  const dilutionCard = () =>
    cards(section('chem')).find((c) => c.dataset.toolId === 'chem__acid-dilution-hcl')!;

  it('dilutes 1,000 gal of 28% HCl to 15% with realistic water and total volumes', () => {
    renderApp();
    const card = dilutionCard();
    fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
    fireEvent.click(within(card).getByText('Load example'));
    expect(within(card).getByText('Water to Add').parentElement?.textContent).toMatch(/989\./);
    expect(within(card).getByText('Dilute Volume').parentElement?.textContent).toMatch(/1,?989\./);
    expect(card.textContent).not.toMatch(BAD);
  });

  it('warns when the target percent is not below the raw percent', () => {
    renderApp();
    const card = dilutionCard();
    fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
    fireEvent.change(within(card).getByLabelText(/Raw Volume/), { target: { value: '1000' } });
    fireEvent.change(within(card).getByLabelText(/Raw % HCL/), { target: { value: '15' } });
    fireEvent.change(within(card).getByLabelText(/Target Dilute %/), { target: { value: '15' } });
    fireEvent.change(within(card).getByLabelText(/Raw Density/), { target: { value: '8.967' } });
    expect(within(card).getByRole('alert').textContent).toMatch(/lower than raw/i);
    expect(within(card).getByText('Dilute Volume').parentElement?.textContent).toContain('—');
  });
});

describe('High-Rate Gear Optimizer', () => {
  it('shows the Best Match gear mix and restores it after an alternative is selected', async () => {
    renderApp('amped');
    const card = section('hp').querySelector(
      '[data-tool-id="hp__high-rate-gear-optimizer"]',
    ) as HTMLElement;
    fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
    fireEvent.click(within(card).getByText('Load example'));
    fireEvent.click(card.querySelector('#go-btn') as HTMLElement);
    await waitFor(() => {
      expect(within(card).getByText('Best Match')).toBeTruthy();
    });
    const best = within(card).getByRole('button', { name: 'Select best match distribution' });
    expect(best.textContent).toMatch(/\d+×\d/);
    expect(within(card).getByText('Gear Assignment')).toBeTruthy();
    expect(card.querySelector('table')).not.toBeNull();
    const alt = card.querySelector('.alt-card') as HTMLElement | null;
    if (alt) {
      fireEvent.click(alt);
      expect(best.getAttribute('aria-pressed')).toBe('false');
      fireEvent.click(best);
      expect(best.getAttribute('aria-pressed')).toBe('true');
    }
  });
});

describe('Field Bulletins', () => {
  it('opens from the Home card, sidebar, and a section banner', async () => {
    renderApp();
    fireEvent.click(screen.getByRole('button', { name: /Field Bulletins/i }));
    await waitFor(() => {
      expect(section('bulletins').classList.contains('active')).toBe(true);
      expect(within(section('bulletins')).getByLabelText('Search field bulletins')).toBeTruthy();
    });
    expect(within(section('bulletins')).getByText('Field Bulletins')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    fireEvent.click(document.querySelector('#sidebar-nav [data-tab="math"]') as HTMLElement);
    expect(section('math').classList.contains('active')).toBe(true);
    fireEvent.click(within(section('math')).getByRole('button', { name: /Read Math Bulletin/i }));
    await waitFor(() => {
      expect(section('bulletins').classList.contains('active')).toBe(true);
      expect(within(section('bulletins')).getByRole('button', { name: '← Back' })).toBeTruthy();
      expect(within(section('bulletins')).getByText(/Frac Field Math/)).toBeTruthy();
    });
    fireEvent.click(within(section('bulletins')).getByRole('button', { name: '← Back' }));
    expect(section('math').classList.contains('active')).toBe(true);
  });

  it('filters and searches the bulletin index', async () => {
    renderApp();
    fireEvent.click(document.getElementById('field-bulletins-home-card') as HTMLElement);
    await waitFor(() => {
      expect(within(section('bulletins')).getByText(/Proppant Ops/)).toBeTruthy();
    });
    fireEvent.click(within(section('bulletins')).getByRole('button', { name: 'Chem' }));
    expect(within(section('bulletins')).getByText(/Chemical Dosing/)).toBeTruthy();
    expect(within(section('bulletins')).queryByText(/Proppant Ops/)).toBeNull();
    fireEvent.click(within(section('bulletins')).getByRole('button', { name: /^All$/ }));
    fireEvent.change(within(section('bulletins')).getByLabelText('Search field bulletins'), {
      target: { value: 'rod load' },
    });
    await waitFor(() => {
      expect(within(section('bulletins')).getByText(/Rod Loads/)).toBeTruthy();
    });
    expect(within(section('bulletins')).queryByText(/Chemical Dosing/)).toBeNull();
  });

  it('filters bulletins by experience level and remembers the choice', async () => {
    localStorage.removeItem('ampdFrac_bulletin_level_v1');
    renderApp();
    fireEvent.click(document.getElementById('field-bulletins-home-card') as HTMLElement);
    await waitFor(() => {
      expect(within(section('bulletins')).getByText(/Field Calculations for New Hands/)).toBeTruthy();
    });
    fireEvent.click(
      within(section('bulletins')).getByRole('button', { name: 'Green Hat, New hands · under 2 years' }),
    );
    expect(within(section('bulletins')).getByText(/Field Calculations for New Hands/)).toBeTruthy();
    expect(within(section('bulletins')).queryByText(/Job-Design Calculations for Seasoned Hands/)).toBeNull();
    expect(localStorage.getItem('ampdFrac_bulletin_level_v1')).toBe('green');
    fireEvent.click(within(section('bulletins')).getByText(/Field Calculations for New Hands/));
    await waitFor(() => {
      expect(
        within(section('bulletins')).getByRole('button', { name: /Field Calculations for Experienced Hands/ }),
      ).toBeTruthy();
    });
    fireEvent.click(
      within(section('bulletins')).getByRole('button', { name: /Field Calculations for Experienced Hands/ }),
    );
    await waitFor(() => {
      expect(within(section('bulletins')).getByText(/Field Calculations for Experienced Hands/)).toBeTruthy();
    });
    fireEvent.click(within(section('bulletins')).getByRole('button', { name: '← Back' }));
    fireEvent.click(within(section('bulletins')).getByRole('button', { name: 'All levels' }));
    fireEvent.click(within(section('bulletins')).getByRole('button', { name: 'Frac Diagnostics' }));
    await waitFor(() => {
      expect(within(section('bulletins')).getByText(/Fracture Mechanics and Pressure Diagnostics/)).toBeTruthy();
    });
    fireEvent.click(within(section('bulletins')).getByText(/Fracture Mechanics and Pressure Diagnostics/));
    await waitFor(() => {
      expect(within(section('bulletins')).getByText('Related bulletins')).toBeTruthy();
    });
  });
});

describe('Suction / Discharge Hose Count', () => {
  const hoseCard = () =>
    section('hp').querySelector('[data-tool-id="hp__suction-discharge-hose-count"]') as HTMLElement;

  it('sizes 4/6/8 hoses, shows velocity, and opens the hose bulletin', async () => {
    renderApp();
    const card = hoseCard();
    fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
    fireEvent.click(within(card).getByText('Load example'));
    expect(within(card).getByText('Suction rig-up').parentElement?.textContent).toContain('10 × 4"');
    expect(within(card).getByText('Discharge rig-up').parentElement?.textContent).toContain('7 × 4"');
    expect(within(card).getByText('Suction Velocity').parentElement?.textContent).not.toContain('—');

    fireEvent.click(within(card).getByRole('button', { name: 'Suction blender ports 1× 8"' }));
    expect(within(card).getByText('Suction rig-up').parentElement?.textContent).toContain(
      '1 × 8" + 6 × 4"',
    );
    expect(JSON.parse(localStorage.getItem('ampdFrac_hose_ports_v1') ?? '{}').suction).toEqual({
      ports8: 1,
      ports6: 0,
    });

    fireEvent.click(within(card).getByLabelText(/Long suction run derate/));
    expect(card.textContent).toMatch(/−18%/);

    fireEvent.click(within(card).getByRole('button', { name: /Read Suction & Discharge Hose Bulletin/ }));
    await waitFor(() => {
      expect(section('bulletins').classList.contains('active')).toBe(true);
      expect(within(section('bulletins')).getByText(/Suction & Discharge Hoses/)).toBeTruthy();
    });
    expect(within(section('bulletins')).getByText(/Safe standard rates and ceilings/)).toBeTruthy();
    fireEvent.click(
      within(section('bulletins')).getByRole('button', { name: 'Suction / Discharge Hose Count' }),
    );
    await waitFor(() => {
      expect(section('hp').classList.contains('active')).toBe(true);
    });
  });
});

describe('Rod Load & Max PSI Checker', () => {
  it('loads the sample pump and shows rod load, percent, and governing max PSI', () => {
    renderApp();
    const card = section('hp').querySelector(
      '[data-tool-id="hp__rod-load-pump-curve-calculator"]',
    ) as HTMLElement;
    fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
    fireEvent.click(within(card).getByText('Load example'));
    expect(within(card).getByText('Current Rod Load').parentElement?.textContent).toMatch(/135,187/);
    expect(card.textContent).toMatch(/60\.1%/);
    expect(within(card).getByText('Max Safe Pressure').parentElement?.textContent).toMatch(/12,400/);
    expect(card.textContent).toMatch(/fluid-end max PSI/i);
    expect(within(card).getByText('Gear Rate').parentElement?.textContent).toMatch(/9\.75/);
    expect(card.querySelector('.pump-curve-svg')).not.toBeNull();
    expect(card.textContent).not.toMatch(BAD);
  });

  it('shows a higher rod load on a 5.0 in plunger at 10,000 psi', () => {
    renderApp();
    const card = section('hp').querySelector(
      '[data-tool-id="hp__rod-load-pump-curve-calculator"]',
    ) as HTMLElement;
    fireEvent.click(card.querySelector('.tool-card-head') as HTMLElement);
    fireEvent.change(within(card).getByLabelText('Pump / Fluid End'), {
      target: { value: 'SPM_TWS_2250' },
    });
    fireEvent.click(within(card).getByRole('button', { name: '5.0"' }));
    fireEvent.change(within(card).getByLabelText(/Treating \/ Discharge PSI/), {
      target: { value: '10000' },
    });
    expect(within(card).getByText('Current Rod Load').parentElement?.textContent).toMatch(/196,350/);
    expect(within(card).getByText('Max Safe Pressure').parentElement?.textContent).toMatch(/12,159/);
    expect(card.textContent).toMatch(/Governing limit:\s*rod load/i);
  });
});
