#!/usr/bin/env bun
// Converts strongs-greek-dictionary.js into src/lib/lexicon.ts
// Run with: bun run scripts/process-lexicon.ts

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const RAW_FILE = join(import.meta.dir, 'strongs-greek-dictionary.js');
const OUT_FILE = join(import.meta.dir, '../src/lib/lexicon.ts');

const raw = readFileSync(RAW_FILE, 'utf-8');

// Strip the JS variable declaration, leaving just the JSON object
const jsonStart = raw.indexOf('{');
const jsonEnd = raw.lastIndexOf('}');
const jsonStr = raw.slice(jsonStart, jsonEnd + 1);

const data = JSON.parse(jsonStr) as Record<string, {
  lemma?: string;
  translit?: string;
  strongs_def?: string;
  kjv_def?: string;
  derivation?: string;
}>;

function cleanDefinition(def: string): string {
  return def
    .replace(/\bG\d+\b/g, '')       // remove Strong's cross-refs like G1234
    .replace(/\s{2,}/g, ' ')
    .trim()
    .replace(/^[,;:\s]+|[,;:\s]+$/g, '') // trim leading/trailing punctuation
    .trim();
}

function isUseful(key: string, entry: typeof data[string]): boolean {
  const { lemma, kjv_def, strongs_def } = entry;

  // Must have a Greek lemma
  if (!lemma || !lemma.trim()) return false;

  // Skip single-character entries (alphabet letters)
  if ([...lemma.trim()].length <= 1) return false;

  // Must have some definition
  if (!kjv_def || kjv_def.trim().length < 2) return false;
  if (!strongs_def || strongs_def.trim().length < 3) return false;

  // Skip entries where kjv_def is only a single capitalized proper name with no spaces
  const kj = kjv_def.trim();
  if (/^[A-Z][a-zA-Z]+$/.test(kj) && !kj.includes(' ')) return false;

  return true;
}

type DrillWord = {
  strongs: string;
  lemma: string;
  translit: string;
  definition: string;
  fullDef: string;
};

const words: DrillWord[] = [];

for (const [key, entry] of Object.entries(data)) {
  if (!isUseful(key, entry)) continue;

  const definition = cleanDefinition(entry.kjv_def!);
  if (definition.length < 2) continue;

  words.push({
    strongs: key,
    lemma: entry.lemma!.trim(),
    translit: (entry.translit || '').trim(),
    definition,
    fullDef: (entry.strongs_def || entry.kjv_def || '').trim(),
  });
}

// Sort by Strongs number for deterministic output
words.sort((a, b) => {
  const na = parseInt(a.strongs.slice(1));
  const nb = parseInt(b.strongs.slice(1));
  return na - nb;
});

const lines = words.map(w =>
  `  { strongs: ${JSON.stringify(w.strongs)}, lemma: ${JSON.stringify(w.lemma)}, translit: ${JSON.stringify(w.translit)}, definition: ${JSON.stringify(w.definition)}, fullDef: ${JSON.stringify(w.fullDef)} },`
);

const output = `// AUTO-GENERATED — do not edit by hand
// Run: bun run scripts/process-lexicon.ts to regenerate
import type { DrillWord } from './types';

export const LEXICON: DrillWord[] = [
${lines.join('\n')}
];
`;

mkdirSync(join(import.meta.dir, '../src/lib'), { recursive: true });
writeFileSync(OUT_FILE, output, 'utf-8');

console.log(`✓ Generated ${words.length} lexicon entries → src/lib/lexicon.ts`);
