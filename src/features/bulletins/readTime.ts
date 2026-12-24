import { figureReaderText } from './charts/BulletinFigure';
import type { FieldBulletin } from './types';

const WORDS_PER_MINUTE = 200;

function push(parts: string[], value: string | undefined) {
  if (value) parts.push(value);
}

/** Reader-visible bulletin text: prose, examples, tables, lists, and self-check. */
export function bulletinVisibleText(bulletin: FieldBulletin): string {
  const parts: string[] = [];
  push(parts, bulletin.title);
  push(parts, bulletin.subtitle);
  bulletin.tldr.forEach((line) => push(parts, line));
  bulletin.outcomes?.forEach((line) => push(parts, line));
  bulletin.safety.forEach((note) => {
    push(parts, note.title);
    push(parts, note.body);
  });
  if (bulletin.presentation !== 'manual') bulletin.concepts.forEach((line) => push(parts, line));
  if (bulletin.presentation !== 'manual') bulletin.referenceTables?.forEach((table) => {
    push(parts, table.caption);
    table.headers.forEach((header) => push(parts, header));
    table.rows.forEach((row) => row.forEach((cell) => push(parts, cell)));
  });
  let figureNumber = 0;
  bulletin.sections?.forEach((section) => {
    push(parts, section.heading);
    section.blocks.forEach((block) => {
      if (block.type === 'p') push(parts, block.text);
      if (block.type === 'list') block.items.forEach((item) => push(parts, item));
      if (block.type === 'callout') {
        push(parts, block.title);
        push(parts, block.body);
      }
      if (block.type === 'table') {
        push(parts, block.table.caption);
        block.table.headers.forEach((header) => push(parts, header));
        block.table.rows.forEach((row) => row.forEach((cell) => push(parts, cell)));
      }
      if (block.type === 'figure') {
        figureNumber += 1;
        push(parts, figureReaderText(block.figure, figureNumber));
      }
      if (block.type === 'formula') {
        push(parts, block.expression);
        block.variables.forEach((variable) => {
          push(parts, variable.symbol);
          push(parts, variable.meaning);
        });
      }
    });
  });
  bulletin.examples.forEach((example) => {
    push(parts, example.title);
    push(parts, example.scenario);
    push(parts, example.formula);
    example.steps.forEach((step) => {
      push(parts, step.label);
      push(parts, step.detail);
    });
    push(parts, example.answer);
  });
  bulletin.troubleshooting.forEach((row) => {
    push(parts, row.see);
    push(parts, row.cause);
    push(parts, row.action);
  });
  bulletin.selfCheck?.forEach((item) => {
    push(parts, item.question);
    push(parts, item.answer);
  });
  return parts.join(' ');
}

export function bulletinWordCount(bulletin: FieldBulletin): number {
  return bulletinVisibleText(bulletin)
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Minutes at 200 words per minute, rounded to the nearest minute. */
export function bulletinReadMinutes(bulletin: FieldBulletin): number {
  return Math.max(1, Math.round(bulletinWordCount(bulletin) / WORDS_PER_MINUTE));
}

export function bulletinReadMinutesExact(bulletin: FieldBulletin): number {
  return bulletinWordCount(bulletin) / WORDS_PER_MINUTE;
}
