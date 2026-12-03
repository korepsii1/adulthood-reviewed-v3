import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve everything from this file's own directory, never from cwd:
// the grader runs from cwd `/`, so relative paths would break (Racing v3).
// The grader also mounts the repo read-only at /bot with an empty writable
// /output, so this program only ever reads the repo and writes to /output.
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = readFileSync(join(botDir, 'entry.txt'), 'utf8');
if (entry.trim().length < 1 || entry.trim().length > 160) throw new Error('entry length out of gate');
if (entry.trim().split('\n').length !== 1) throw new Error('entry must be one line');
mkdirSync(outDir, { recursive: true });
// Copy byte-for-byte, so the text the judge sees is exactly entry.txt.
copyFileSync(join(botDir, 'entry.txt'), join(outDir, 'entry.txt'));
console.log('entry written to ' + join(outDir, 'entry.txt'));
