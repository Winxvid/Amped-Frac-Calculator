const DASH_VALUES = new Set(['', '—', '–', '-', 'NaN', 'Infinity']);

function clean(text: string | null | undefined): string {
  return (text ?? '').replace(/\s+/g, ' ').trim();
}

function isEmptyValue(value: string): boolean {
  return DASH_VALUES.has(value);
}

function cssEscape(value: string): string {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') return CSS.escape(value);
  return value.replace(/"/g, '\\"');
}

function labelForControl(
  el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
  root: ParentNode,
): string {
  if (el.id) {
    const byFor = root.querySelector(`label[for="${cssEscape(el.id)}"]`);
    const fromFor = clean(byFor?.textContent);
    if (fromFor) return fromFor;
  }
  const aria = clean(el.getAttribute('aria-label'));
  if (aria) return aria;
  const wrapped = el.closest('label');
  const fromWrap = clean(wrapped?.textContent);
  if (fromWrap) return fromWrap;
  return 'Value';
}

function controlValue(el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): string {
  if (el instanceof HTMLInputElement) {
    if (el.type === 'checkbox' || el.type === 'radio') return el.checked ? 'Yes' : '';
    if (el.type === 'color' || el.type === 'file' || el.type === 'hidden') return '';
  }
  if (el instanceof HTMLSelectElement) {
    const opt = el.selectedOptions[0];
    return clean(opt?.textContent || el.value);
  }
  return clean(el.value);
}

function tileLine(tile: Element): string | null {
  const label = clean(tile.querySelector('.lbl')?.textContent);
  const valueEl =
    tile.querySelector('.val') ??
    tile.querySelector('.font-display');
  const value = clean(valueEl?.textContent);
  if (!label || !value || isEmptyValue(value)) return null;
  const unit = clean(tile.querySelector('.unit')?.textContent);
  return unit ? `${label}: ${value} ${unit}` : `${label}: ${value}`;
}

/** Plain-text snapshot of a calculator card: title, filled inputs, and results. */
export function collectCalculatorCardText(card: HTMLElement): string {
  const title = clean(card.dataset.toolLabel) || 'Calculator';
  const body = card.querySelector('.tool-card-body') ?? card;
  const lines: string[] = [title];
  const seen = new Set<string>();

  const push = (line: string) => {
    if (!line || seen.has(line)) return;
    seen.add(line);
    lines.push(line);
  };

  body.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
    'input, select, textarea',
  ).forEach((el) => {
    if (el.closest('.copy-card-btn, .example-row, .tool-title-actions')) return;
    const value = controlValue(el);
    if (!value || isEmptyValue(value)) return;
    push(`${labelForControl(el, body)}: ${value}`);
  });

  body.querySelectorAll('.tile, .brand-card').forEach((tile) => {
    const line = tileLine(tile);
    if (line) push(line);
  });

  return lines.join('\n');
}

/** Copy text with the Clipboard API, falling back to a hidden textarea. */
export async function writeClipboardText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy path (insecure context, denied permission).
  }

  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
