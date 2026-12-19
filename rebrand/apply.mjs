#!/usr/bin/env node
// PostEleos rebrand: turns the upstream Postiz tree into PostEleos.
//
// Safe to run again (idempotent). Run it after every merge from upstream Postiz:
//   node rebrand/apply.mjs
//
// What it changes: user-facing names, brand colours, logo/favicon files, Docker names.
// What it leaves alone on purpose: package scopes (@gitroom/*), POSTIZ_* env var names,
// x-postiz-* API headers, ui://postiz MCP URIs and docs.postiz.com links. Renaming those
// would break upgrades and existing integrations without changing anything users see.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');

const TEXT_EXT = new Set([
  '.ts', '.tsx', '.js', '.mjs', '.cjs', '.json', '.scss', '.css', '.html',
  '.yaml', '.yml', '.svg', '.sh', '.prisma', '.txt', '.example', '.properties',
]);
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', '.next', 'rebrand', 'coverage', '.nx']);
// Files that must keep the word "Postiz": licence, legal agreements, upstream attribution.
const KEEP_FILES = new Set([
  'LICENSE', 'CCLA.md', 'ICLA.md', 'CONTRIBUTING.md', 'SECURITY.md', 'NOTICE.md',
  'pnpm-lock.yaml', 'i18n.lock',
  'apps/frontend/src/components/layout/source.code.link.tsx',
]);
const SCAN_ROOTS = [
  'apps', 'libraries', 'var', '.devcontainer',
  'docker-compose.yaml', 'docker-compose.dev.yaml', '.env.example', 'Dockerfile.dev',
  'chatgpt-app-submission.json', 'sonar-project.properties',
];

// Upstream purple scale -> SalesEleos indigo scale (Tailwind indigo).
const COLOURS = {
  '#612bd3': '#4338ca', '#612ad5': '#4338ca',
  '#5520cb': '#3730a3', '#5720cb': '#3730a3', '#5023b8': '#3730a3', '#5826c2': '#3730a3',
  '#3900b2': '#312e81', '#291259': '#312e81', '#2d1b57': '#1e1b4b',
  '#7236f1': '#4f46e5', '#713ce2': '#4f46e5', '#7640e0': '#4f46e5', '#662fda': '#4f46e5', '#6730d9': '#4f46e5',
  '#8155dd': '#6366f1',
  '#ae8afc': '#a5b4fc', '#b69dec': '#a5b4fc',
  '#cebdf2': '#c7d2fe', '#dacbfb': '#c7d2fe', '#ebe8ff': '#e0e7ff',
  '#fc69ff': '#818cf8',
};
const COLOUR_RE = new RegExp(Object.keys(COLOURS).join('|'), 'gi');
const COLOUR_EXT = new Set(['.scss', '.css', '.tsx', '.ts', '.js', '.svg', '.html']);

const isDockerFile = (r) =>
  /^(docker-compose(\.dev)?\.yaml|\.env\.example|\.devcontainer\/|var\/docker\/)/.test(r);

function transform(r, src) {
  let s = src;
  // Product name, in every language file and UI string.
  s = s.replace(/\bPostiz\b/g, 'PostEleos');
  // Postiz's pre-rename brand, still shown in some page titles.
  s = s.replace(/\bGitroom\b/g, 'PostEleos');
  // Outbound user agents should not claim to be postiz.com.
  s = s.replace(/ \(\+https:\/\/postiz\.com\)/g, '');
  s = s.replace(/MyPostizAgent/g, 'MyPostEleosAgent');
  s = s.replace(/localhost\/postiz\b(?!-)/g, 'localhost/posteleos');
  if (COLOUR_EXT.has(path.extname(r)) && (r.startsWith('apps/') || r.startsWith('libraries/'))) {
    s = s.replace(COLOUR_RE, (m) => COLOURS[m.toLowerCase()]);
  }
  if (isDockerFile(r)) {
    s = s.replace(/ghcr\.io\/gitroomhq\/postiz-app:latest/g, 'posteleos:latest');
    s = s.replace(/container_name: postiz\b(?!-)/g, 'container_name: posteleos');
    s = s.replace(/\bpostiz-(?!app\b)/g, 'posteleos-');
    s = s.replace(/^( {2})postiz:$/m, '$1posteleos:');
    s = s.replace(/- postiz$/gm, '- posteleos');
  }
  if (r === 'apps/extension/manifest.json' || r === 'apps/extension/manifest.dev.json') {
    s = s.replace(/"name": "postiz"/gi, '"name": "PostEleos"');
  }
  return s;
}

function* walk(p) {
  const abs = path.join(ROOT, p);
  if (!fs.existsSync(abs)) return;
  const st = fs.statSync(abs);
  if (st.isFile()) return yield abs;
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    yield* walk(path.join(p, e.name));
  }
}

let changed = 0;
for (const root of SCAN_ROOTS) {
  for (const abs of walk(root)) {
    const r = rel(abs);
    const ext = path.extname(r) || path.basename(r);
    if (KEEP_FILES.has(r) || KEEP_FILES.has(path.basename(r))) continue;
    if (!TEXT_EXT.has(ext) && !r.endsWith('.env.example') && !r.startsWith('var/docker/')) continue;
    const src = fs.readFileSync(abs, 'utf8');
    const out = transform(r, src);
    if (out !== src) {
      fs.writeFileSync(abs, out);
      changed++;
    }
  }
}
console.log(`text: ${changed} files updated`);

// English strings for keys PostEleos adds. Other languages fall back to English.
const EN = 'libraries/react-shared-libraries/src/translation/locales/en/translation.json';
const NEW_KEYS = {
  posteleos_point_plan: 'Plan every post on one calendar',
  posteleos_point_channels: 'Publish to 30+ social and chat channels at the right time',
  posteleos_point_team: 'Work as a team, with review before posting',
  posteleos_point_measure: 'See what worked and do more of it',
  posteleos_tagline_1: 'Every post.',
  posteleos_tagline_2: 'Every channel.',
  posteleos_tagline_3: 'One calendar.',
  posteleos_based_on_postiz: 'PostEleos is based on Postiz, open source under AGPL-3.0.',
  source_code: 'Source code',
  posteleos_billing_headline_1: 'Plan, publish and measure',
  posteleos_billing_headline_2: 'every social post',
  posteleos_billing_headline_3: 'from one calendar',
  posteleos_billing_after_title: 'Plan, publish and measure',
};
{
  const abs = path.join(ROOT, EN);
  const src = fs.readFileSync(abs, 'utf8');
  const json = JSON.parse(src);
  const missing = Object.entries(NEW_KEYS).filter(([k]) => !(k in json));
  if (missing.length) {
    const nl = src.includes('\r\n') ? '\r\n' : '\n';
    const body = missing.map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',' + nl);
    const out = src.replace(/\s*\}\s*$/, `,${nl}${body}${nl}}${nl}`);
    JSON.parse(out); // must still be valid
    fs.writeFileSync(abs, out);
  }
  console.log(`translations: ${missing.length} keys added`);
}

// Brand files.
const ASSETS = path.join(ROOT, 'rebrand', 'assets');
const mark = fs.readFileSync(path.join(ASSETS, 'mark.svg'));
const wordmark = fs.readFileSync(path.join(ASSETS, 'wordmark.svg'));
const pub = (f) => path.join(ROOT, 'apps/frontend/public', f);
for (const f of ['postiz.svg', 'logo.svg']) fs.writeFileSync(pub(f), mark);
for (const f of ['postiz-text.svg', 'logo-text.svg']) fs.writeFileSync(pub(f), wordmark);

let sharp;
try {
  sharp = createRequire(path.join(ROOT, 'apps/frontend/package.json'))('sharp');
} catch {
  try { sharp = createRequire(path.join(ROOT, 'package.json'))('sharp'); } catch { /* below */ }
}
if (!sharp) {
  console.log('icons: skipped (run pnpm install first so sharp is available)');
} else {
  const png = (size) => sharp(mark, { density: 384 }).resize(size, size).png().toBuffer();
  const [p16, p32, p48, p128] = await Promise.all([png(16), png(32), png(48), png(128)]);
  fs.writeFileSync(pub('favicon.png'), p48);
  fs.writeFileSync(pub('postiz-fav.png'), p48);
  fs.writeFileSync(path.join(ROOT, 'apps/extension/public/icon-32.png'), p32);
  fs.writeFileSync(path.join(ROOT, 'apps/extension/public/icon-128.png'), p128);
  // ICO container holding PNG images (supported by every current browser).
  const imgs = [[16, p16], [32, p32], [48, p48]];
  const head = Buffer.alloc(6 + 16 * imgs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(imgs.length, 4);
  let offset = head.length;
  imgs.forEach(([size, buf], i) => {
    const o = 6 + i * 16;
    head.writeUInt8(size, o); head.writeUInt8(size, o + 1);
    head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(buf.length, o + 8); head.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  fs.writeFileSync(pub('favicon.ico'), Buffer.concat([head, ...imgs.map(([, b]) => b)]));
  console.log('icons: favicon.ico, favicon.png, extension icons written');
}
