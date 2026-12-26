// Builds llms.txt (https://llmstxt.org/) for this profile: who I am, from the
// README, and every public project, from the GitHub REST API, with a link to
// each project's own llms.txt when its site publishes one. Projects linked in
// the README come first; the rest go under "Other repositories".
// Runs daily in .github/workflows/stats.yml, next to the stats cards.
// No dependencies: Node 20+ only. DATA_FILE renders from a saved repo list.
import { readFile, writeFile } from 'node:fs/promises';

const USER = process.env.STATS_USER ?? 'felipesauer';
const EXTRA = (process.env.EXTRA_REPOS ?? 'mnema-work/mnema,capibr/br').split(',').map((s) => s.trim()).filter(Boolean);
const EXCLUDE = new Set((process.env.EXCLUDE_REPOS ?? `${USER}/${USER},${USER}/${USER}.github.io`).split(',').map((s) => s.trim().toLowerCase()));
const TOKEN = process.env.GITHUB_TOKEN;
const OUT = process.env.LLMS_FILE ?? 'llms.txt';
const SITE = process.env.SITE_URL ?? `https://${USER}.github.io/`;
// Homepages that are package registries or GitHub itself never serve an llms.txt.
const NO_LLMS_HOSTS = /(^|\.)(github\.com|npmjs\.com|packagist\.org)$/;

async function gh(path) {
  const res = await fetch(`https://api.github.com/${path}`, {
    headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) },
  });
  if (!res.ok) throw new Error(`GET ${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

/** The project's own llms.txt URL, if its site answers with one. */
async function findLlms(homepage) {
  if (!homepage) return undefined;
  let url;
  try {
    url = new URL('llms.txt', homepage.endsWith('/') ? homepage : `${homepage}/`);
  } catch {
    return undefined;
  }
  if (url.protocol !== 'https:' || NO_LLMS_HOSTS.test(url.hostname)) return undefined;
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return undefined;
    // An llms.txt starts with its H1; a 200 HTML page (SPA fallback) does not.
    return (await res.text()).trimStart().startsWith('# ') ? url.href : undefined;
  } catch {
    return undefined;
  }
}

/** A repo with GitHub Pages and no homepage set is served at <owner>.github.io/<repo>/. */
export function siteOf(r) {
  if (r.homepage) return r.homepage;
  if (!r.has_pages) return '';
  const [owner, name] = r.full_name.split('/');
  return `https://${owner.toLowerCase()}.github.io/${name}/`;
}

async function collect() {
  const owned = await gh(`users/${USER}/repos?type=owner&per_page=100`);
  const extra = await Promise.all(EXTRA.map((full) => gh(`repos/${full}`)));
  const repos = [...owned, ...extra].filter(
    (r) => !r.fork && !r.archived && !r.private && !EXCLUDE.has(r.full_name.toLowerCase()),
  );
  return Promise.all(
    repos.map(async (r) => {
      const homepage = siteOf(r);
      return {
        name: r.name,
        fullName: r.full_name,
        url: r.html_url,
        description: r.description ?? '',
        homepage,
        llms: await findLlms(homepage),
      };
    }),
  );
}

/** Markdown inline formatting out, for the one-line summary. */
const plain = (s) => s.replace(/\*\*|__|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();
const label = (s) => s.replace(/[[\]]/g, '');
const sentence = (s) => (s && !/[.!?]$/.test(s) ? `${s}.` : s);

/** Name, headline and first paragraph of the README's whoami section. */
export function readmeIntro(readme) {
  const h1 = readme.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1] ?? readme.match(/^# (.+)$/m)?.[1] ?? USER;
  const [name, headline] = h1.split('·').map((s) => s.trim());
  const whoami = readme.split(/^## .*whoami.*$/m)[1] ?? '';
  const paragraph = whoami.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !p.startsWith('#')) ?? '';
  const linkedin = readme.match(/https:\/\/www\.linkedin\.com\/in\/[\w-]+\/?/)?.[0];
  return { name, headline, summary: plain(paragraph), linkedin };
}

export function renderLlms({ readme, repos }) {
  const intro = readmeIntro(readme);
  const featured = (r) => readme.includes(r.url);
  const byName = (a, b) => a.name.localeCompare(b.name);
  const entry = (r) => {
    const site = r.homepage && !r.homepage.startsWith(r.url) ? r.homepage : r.url;
    const notes = [sentence(r.description)];
    if (site !== r.url) notes.push(`Source: ${r.url}`);
    return `- [${label(r.name)}](${site})${notes.join(' ').trim() ? `: ${notes.join(' ').trim()}` : ''}`;
  };
  const lines = [`# ${intro.name}`, ''];
  if (intro.summary) lines.push(`> ${intro.summary}`, '');
  if (intro.headline) lines.push(`- Role: ${intro.headline}`);
  lines.push(`- GitHub: https://github.com/${USER}`);
  if (intro.linkedin) lines.push(`- LinkedIn: ${intro.linkedin}`);
  lines.push(`- Projects site: ${SITE}`, '');
  const main = repos.filter(featured).sort(byName);
  const rest = repos.filter((r) => !featured(r)).sort(byName);
  if (main.length) lines.push('## Projects', '', ...main.map(entry), '');
  const docs = repos.filter((r) => r.llms).sort(byName);
  if (docs.length) lines.push('## Project docs for LLMs', '', ...docs.map((r) => `- [${label(r.name)} llms.txt](${r.llms})`), '');
  if (rest.length) lines.push('## Other repositories', '', ...rest.map(entry), '');
  return lines.join('\n');
}

const readme = await readFile('README.md', 'utf8');
const repos = process.env.DATA_FILE ? JSON.parse(await readFile(process.env.DATA_FILE, 'utf8')) : await collect();
await writeFile(OUT, renderLlms({ readme, repos }));
console.log(`${OUT}: ${repos.length} repos, ${repos.filter((r) => r.llms).length} with llms.txt`);
