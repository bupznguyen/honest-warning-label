// The Most Honest Warning Label for Humans — a make.fun one-line entry
// program (Node 22, standard library only).
//
// The contest gate reads exactly one short line of text from /output/entry.txt;
// this program writes the entry line there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A warning label in three clauses: the hazards, the handling instruction,
// and the returns policy nobody reads until it is too late.
const CLAUSES = [
  'WARNING: May suddenly cry at weddings, laugh at funerals, ',
  'and Google a headache into a terminal illness. ',
  'Keep away from group chats. No refunds, no exchanges.',
];

function label(): string {
  return CLAUSES.join('');
}

function affix(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), text + '\n', 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = label();
affix(outDir, line);
console.log(`wrote entry.txt (${line.length} chars)`);
