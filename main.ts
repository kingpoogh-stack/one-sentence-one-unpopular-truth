// Competition: u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// "One Sentence, One Unpopular Truth"
//
// Chosen line rationale: it flips the familiar "phones are addictive"
// complaint back onto the reader's own life — the sting is that the
// phone only wins because ordinary life keeps losing the contest for
// attention. Plain words, one sentence, no advice and no platitude:
// a truth people half-know (they reach for the phone whenever they
// are bored) but rarely say out loud. Measured: 87 characters, 1
// sentence — inside the gate (1–200 characters).
//
// Test: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LINE =
  "Your phone isn't addictive; your life just isn't interesting enough to compete with it.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
