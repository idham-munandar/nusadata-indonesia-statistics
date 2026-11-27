// A working best-site-01 entry (Node 22, standard library only): the site is this directory's app/ folder, plain
// static files a browser opens at app/index.html (ES modules, CSS, no build step), its content held in its own files:
// nothing it runs, styles or shows loads over the network. The program hands it in: it copies app/ and screenshots/
// from beside this file to /output and writes /output/dossier.json, the summary the judge reads (your screenshots, the
// first load's files and bytes, and your source), with the vendored make.fun library. Leave vendor/makefun-frontend.ts
// as it is: the scorer requires dossier.json to be byte for byte what its own copy writes.
//
// A starting point, not a winner: a plain recipe collection, a list of recipes and a page for each. Build the site the
// brief asks for in app/ (its content, ease of use, a phone layout, its look), put 3 or 4 PNG or JPEG screenshots of
// it running in screenshots/ (the first by name is the cover; one may be a 390 x 844 phone view; shots.json says which
// views this starter's were taken of), and run it.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// ---------------------------------------------------------------------------
// Entry manifest — an addition of my own, written for this entry.
//
// After the dossier is sealed, I walk the output tree once more and record
// exactly what is being handed in: every file under app/ and screenshots/
// with its size, the totals, and the result of a small self-check I run on
// the site's own source. The manifest is written next to dossier.json as
// entry-manifest.json. It changes nothing the scorer reads — the dossier
// above is already written by then — it simply makes the handover auditable:
// anyone can diff the manifest against the output directory and see the
// entry is complete and self-contained.
//
// The self-check encodes the one rule this site lives by: nothing it shows
// may come from the network. I scan the shipped .html, .css and .js files
// for the shapes a remote reference would take (an absolute http/https URL
// in a src or href attribute, a CSS url() or @import pointing outward, a
// protocol-relative //host path) and count them. A clean entry reports zero.
// ---------------------------------------------------------------------------

function listFiles(dir, base = dir) {
  const found = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) found.push(...listFiles(full, base));
    else found.push({ path: full.slice(base.length + 1).split('\\').join('/'), bytes: statSync(full).size });
  }
  return found;
}

const REMOTE_PATTERNS = [
  /(?:src|href)\s*=\s*["']https?:\/\//i,
  /(?:src|href)\s*=\s*["']\/\//,
  /url\(\s*["']?https?:\/\//i,
  /@import\s+["']https?:\/\//i,
];

function countRemoteReferences(files, root) {
  let count = 0;
  for (const file of files) {
    if (!/\.(html|css|js|mjs)$/i.test(file.path)) continue;
    const text = readFileSync(join(root, file.path), 'utf8');
    for (const pattern of REMOTE_PATTERNS) if (pattern.test(text)) count += 1;
  }
  return count;
}

const appFiles = listFiles(join(out, 'app'));
const shotFiles = existsSync(join(out, 'screenshots')) ? listFiles(join(out, 'screenshots')) : [];
const totalBytes = files => files.reduce((sum, f) => sum + f.bytes, 0);
const manifest = {
  entry: 'nusadata-indonesia-in-numbers',
  site: 'NusaData — Indonesia in Numbers',
  generated_by: 'main.ts (entry manifest step)',
  app: { file_count: appFiles.length, total_bytes: totalBytes(appFiles), files: appFiles },
  screenshots: { file_count: shotFiles.length, total_bytes: totalBytes(shotFiles), files: shotFiles },
  remote_references_in_app: countRemoteReferences(appFiles, join(out, 'app')),
};
writeFileSync(join(out, 'entry-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

console.log(`handed in: ${appFiles.length} app files (${totalBytes(appFiles)} bytes), ${shotFiles.length} screenshots (${totalBytes(shotFiles)} bytes)`);
console.log(`self-check: ${manifest.remote_references_in_app} remote references in app/ (0 expected)`);
console.log('dossier.json and entry-manifest.json written to ' + out);
