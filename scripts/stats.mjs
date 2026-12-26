// Builds assets/stats-dark.svg and assets/stats-light.svg for the profile README.
// Data comes from the GitHub REST API: every public, non-fork, non-archived repo
// owned by USER, plus EXTRA_REPOS (repos you own through an organization).
// Each repo weighs the same in the language chart, so one very large repo
// does not hide the others. No dependencies: Node 20+ only.
import { writeFile, readFile, mkdir } from 'node:fs/promises';

const USER = process.env.STATS_USER ?? 'felipesauer';
const EXTRA = (process.env.EXTRA_REPOS ?? 'mnema-work/mnema,capibr/br').split(',').map((s) => s.trim()).filter(Boolean);
const EXCLUDE = new Set((process.env.EXCLUDE_REPOS ?? `${USER}/${USER},${USER}/${USER}.github.io`).split(',').map((s) => s.trim().toLowerCase()));
const TOKEN = process.env.GITHUB_TOKEN;
const OUT = process.env.OUT_DIR ?? 'assets';
const TOP_LANGS = 6;
const TOP_PROJECTS = 5;
const MIN_PCT = 0.5; // smaller languages are folded into Other

const COLORS = {
  TypeScript: '#3178c6', JavaScript: '#f1e05a', PHP: '#4f5d95', Python: '#3572a5', HTML: '#e34c26',
  CSS: '#663399', Shell: '#89e051', Dockerfile: '#384d54', HCL: '#844fba', Go: '#00add8', Rust: '#dea584',
  Java: '#b07219', 'C#': '#178600', Vue: '#41b883', Blade: '#f7523f', SCSS: '#c6538c', Other: '#8b949e',
};

async function gh(path) {
  const res = await fetch(`https://api.github.com/${path}`, {
    headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) },
  });
  if (!res.ok) throw new Error(`GET ${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

async function collect() {
  const owned = await gh(`users/${USER}/repos?type=owner&per_page=100`);
  const extra = await Promise.all(EXTRA.map((full) => gh(`repos/${full}`)));
  const repos = [...owned, ...extra].filter(
    (r) => !r.fork && !r.archived && !r.private && !EXCLUDE.has(r.full_name.toLowerCase()),
  );
  return Promise.all(
    repos.map(async (r) => ({ name: r.name, stars: r.stargazers_count, languages: await gh(`repos/${r.full_name}/languages`) })),
  );
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function summarize(repos) {
  const share = {};
  let counted = 0;
  for (const r of repos) {
    const total = Object.values(r.languages).reduce((a, b) => a + b, 0);
    if (!total) continue;
    counted += 1;
    for (const [lang, bytes] of Object.entries(r.languages)) share[lang] = (share[lang] ?? 0) + bytes / total;
  }
  const sorted = Object.entries(share).map(([name, v]) => ({ name, pct: (v / counted) * 100 })).sort((a, b) => b.pct - a.pct);
  const langs = sorted.slice(0, TOP_LANGS).filter((l) => l.pct >= MIN_PCT);
  const rest = 100 - langs.reduce((a, l) => a + l.pct, 0);
  if (rest >= 0.1) langs.push({ name: 'Other', pct: rest });
  const projects = [...repos].sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name)).slice(0, TOP_PROJECTS);
  const stars = repos.reduce((a, r) => a + r.stars, 0);
  return { langs, projects, stars, repoCount: repos.length, langCount: sorted.length };
}

const THEMES = {
  dark: { bg: '#0d1117', border: '#30363d', text: '#e6edf3', muted: '#8b949e', accent: '#39d353', track: '#21262d' },
  light: { bg: '#ffffff', border: '#d0d7de', text: '#1f2328', muted: '#59636e', accent: '#1a7f37', track: '#eaeef2' },
};

function render(s, t) {
  const W = 840, X = 28, BW = W - X * 2, COLS = 4;
  const font = `font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"`;
  const parts = [];
  let y = 34;
  parts.push(`<text x="${X}" y="${y}" font-size="15" fill="${t.accent}" ${font}>$ <tspan fill="${t.text}">stats</tspan></text>`);
  y += 26;
  parts.push(`<text x="${X}" y="${y}" font-size="13" fill="${t.text}" ${font}>${s.repoCount} public repos · ${s.stars} stars · ${s.langCount} languages</text>`);
  y += 30;
  parts.push(`<text x="${X}" y="${y}" font-size="12" fill="${t.muted}" ${font}>Languages, each repo counting the same</text>`);
  y += 12;
  // stacked bar
  let x = X;
  const segs = s.langs.map((l, i) => {
    const w = i === s.langs.length - 1 ? X + BW - x : Math.max((l.pct / 100) * BW, 0);
    const seg = `<rect x="${x.toFixed(2)}" y="${y}" width="${w.toFixed(2)}" height="10" fill="${COLORS[l.name] ?? COLORS.Other}"/>`;
    x += w;
    return seg;
  });
  parts.push(`<clipPath id="bar"><rect x="${X}" y="${y}" width="${BW}" height="10" rx="5"/></clipPath><g clip-path="url(#bar)">${segs.join('')}</g>`);
  y += 34;
  const colW = BW / COLS;
  s.langs.forEach((l, i) => {
    const cx = X + (i % COLS) * colW, cy = y + Math.floor(i / COLS) * 22;
    parts.push(`<circle cx="${cx + 5}" cy="${cy - 4}" r="5" fill="${COLORS[l.name] ?? COLORS.Other}"/>`);
    parts.push(`<text x="${cx + 18}" y="${cy}" font-size="12" fill="${t.text}" ${font}>${esc(l.name)}</text>`);
    parts.push(`<text x="${cx + colW - 24}" y="${cy}" font-size="12" fill="${t.muted}" text-anchor="end" ${font}>${l.pct.toFixed(1)}%</text>`);
  });
  y += Math.ceil(s.langs.length / COLS) * 22 + 16;
  parts.push(`<text x="${X}" y="${y}" font-size="12" fill="${t.muted}" ${font}>Stars by project</text>`);
  y += 22;
  const max = Math.max(1, ...s.projects.map((p) => p.stars));
  const labelW = 200, barMax = BW - labelW - 48;
  for (const p of s.projects) {
    const w = Math.max(4, (p.stars / max) * barMax);
    parts.push(`<text x="${X}" y="${y}" font-size="12" fill="${t.text}" ${font}>${esc(p.name)}</text>`);
    parts.push(`<rect x="${X + labelW}" y="${y - 10}" width="${barMax}" height="10" rx="5" fill="${t.track}"/>`);
    parts.push(`<rect x="${X + labelW}" y="${y - 10}" width="${w.toFixed(2)}" height="10" rx="5" fill="${t.accent}"/>`);
    parts.push(`<text x="${X + BW}" y="${y}" font-size="12" fill="${t.muted}" text-anchor="end" ${font}>${p.stars}</text>`);
    y += 22;
  }
  const H = y + 6;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="GitHub stats: ${s.repoCount} public repos, ${s.stars} stars, top language ${esc(s.langs[0]?.name ?? '')}">
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="10" fill="${t.bg}" stroke="${t.border}"/>
${parts.join('\n')}
</svg>
`;
}

const repos = process.env.DATA_FILE ? JSON.parse(await readFile(process.env.DATA_FILE, 'utf8')) : await collect();
const summary = summarize(repos);
await mkdir(OUT, { recursive: true });
for (const [name, theme] of Object.entries(THEMES)) await writeFile(`${OUT}/stats-${name}.svg`, render(summary, theme));
console.log(JSON.stringify({ repos: summary.repoCount, stars: summary.stars, langs: summary.langs }, null, 0));
