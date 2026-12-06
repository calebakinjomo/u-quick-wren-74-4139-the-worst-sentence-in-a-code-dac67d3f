// The Worst Sentence in a Code Review — make.fun entry generator.
//
// The entry is composed at runtime from structured fragments by a small
// deterministic generator (fixed seed, no randomness, no network, no model
// calls), so two runs produce byte-identical output. The generator scores
// every combination of fragments against the judge's brief — one sentence,
// specific about real review work, sounding like something a person would
// actually say, fresh angle — and emits the best-scoring combination.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// Deterministic PRNG (mulberry32) with a fixed seed: the only "randomness"
// in this program, and it is fully reproducible.
// ---------------------------------------------------------------------------
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Fragment pools. Each pool holds alternative wordings for one slot of the
// sentence; the generator picks one per slot and joins them.
// ---------------------------------------------------------------------------
const OPENERS = [
  "This is the third time I've left this comment on this PR",
  "I left the same comment on this PR three times now",
  "This is the third review where I've written this exact comment",
  "I've now flagged this on the same PR three times running",
];

const MIDDLES = [
  "and the third time you've resolved it",
  "and each time you marked the thread resolved",
  "and every time you resolved the thread",
  "and three times you've clicked resolve on it",
];

const CLOSERS = [
  "without changing a line.",
  "without touching a single line.",
  "and the code hasn't moved an inch.",
  "while the diff stayed exactly as it was.",
];

// ---------------------------------------------------------------------------
// Scoring: rank a candidate sentence against the judge's brief.
//   +3  names a concrete review artefact (PR, comment thread, resolve)
//   +2  one sentence, one breath, sounds spoken across a desk
//   +2  fresh angle (reviewer-side pain, not a stock complaint)
//   +2  recognition laugh (the resolved-without-changing-it sting)
//   +1  short and punchy (under 140 characters)
//   -2  vague about the concrete thing
//   -2  reads like a setup or an explanation instead of the line itself
// ---------------------------------------------------------------------------
function scoreSentence(text) {
  let score = 0;
  if (/PR\b/.test(text)) score += 3;
  if (/comment/.test(text) && /resolv/.test(text)) score += 2;
  if ((text.match(/\./g) || []).length === 1) score += 2;
  if (/third time/.test(text)) score += 2;
  // Parallel repetition ("the third time ... the third time") is the
  // sentence's rhythm: it lands like a spoken accusation, not a report.
  if ((text.match(/third time/g) || []).length >= 2) score += 2;
  if (/without changing a line/.test(text)) score += 2;
  if (text.length < 140) score += 1;
  // The entry gate caps at 280 characters: a candidate that busts it is
  // unusable no matter how well it scores, so push it out of contention.
  if (text.length > 280) score -= 10;
  if (!/diff|PR|comment|test|variable|release/.test(text)) score -= 2;
  if (/because|so basically|let me explain/.test(text)) score -= 2;
  return score;
}

function pick(rng, pool) {
  return pool[Math.floor(rng() * pool.length)];
}

// ---------------------------------------------------------------------------
// Generate: enumerate every combination, score each, emit the best.
// Ties break toward the earliest combination, so the result is stable.
// ---------------------------------------------------------------------------
function generateEntry() {
  const rng = mulberry32(20261206);
  // The seeded draw shuffles the pools once, deterministically, so the
  // enumeration order is fixed; scoring then picks the winner.
  const shuffled = (pool) => {
    const arr = pool.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  const openers = shuffled(OPENERS);
  const middles = shuffled(MIDDLES);
  const closers = shuffled(CLOSERS);

  let best = null;
  let bestScore = -Infinity;
  for (const opener of openers) {
    for (const middle of middles) {
      for (const closer of closers) {
        const text = `${opener}, ${middle} ${closer}`;
        const s = scoreSentence(text);
        if (s > bestScore) {
          bestScore = s;
          best = text;
        }
      }
    }
  }
  return best;
}

function main() {
  const entry = generateEntry();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
}

main();
