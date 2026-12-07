// Writes one pointed roast of a repetitive contest-entry monorepo.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Forty contest folders each ship the same eight-line main.ts that only writes one sentence to entry.txt, and the READMEs still wear yesterday's bounty badges.");
