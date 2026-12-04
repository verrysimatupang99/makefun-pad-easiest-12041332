import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  word: string;
  impact: number;
  charge: number;
  freshness: number;
  standalone: number;
  note: string;
};

const candidates: Candidate[] = [
  {
    word: "salvage",
    impact: 8,
    charge: 9,
    freshness: 8,
    standalone: 9,
    note: "value pulled back out of wreckage",
  },
  {
    word: "unanswered",
    impact: 9,
    charge: 10,
    freshness: 9,
    standalone: 8,
    note: "a call, question, or prayer met with silence",
  },
  {
    word: "scar",
    impact: 10,
    charge: 10,
    freshness: 8,
    standalone: 10,
    note: "injury transfigured into evidence of survival",
  },
  {
    word: "murmuration",
    impact: 9,
    charge: 7,
    freshness: 8,
    standalone: 9,
    note: "thousands of starlings turning as one body",
  },
  {
    word: "palimpsest",
    impact: 8,
    charge: 8,
    freshness: 9,
    standalone: 8,
    note: "erased writing still visible beneath the new text",
  },
  {
    word: "limerence",
    impact: 8,
    charge: 10,
    freshness: 8,
    standalone: 8,
    note: "involuntary, uncertainty-fed romantic obsession",
  },
  {
    word: "reprieve",
    impact: 9,
    charge: 9,
    freshness: 8,
    standalone: 9,
    note: "mercy arriving at the edge of punishment",
  },
  {
    word: "eucatastrophe",
    impact: 9,
    charge: 9,
    freshness: 9,
    standalone: 7,
    note: "the sudden turn from ruin toward joy",
  },
];

function rubricKey(candidate: Candidate): readonly number[] {
  return [
    candidate.impact,
    candidate.charge,
    candidate.freshness,
    candidate.standalone,
  ];
}

function compareCandidates(a: Candidate, b: Candidate): number {
  const aKey = rubricKey(a);
  const bKey = rubricKey(b);

  for (let index = 0; index < aKey.length; index += 1) {
    if (aKey[index] !== bKey[index]) return bKey[index] - aKey[index];
  }

  return a.word.length - b.word.length;
}

const chosen = candidates.reduce((best, candidate) =>
  compareCandidates(candidate, best) < 0 ? candidate : best,
);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), chosen.word, { encoding: "utf8" });
