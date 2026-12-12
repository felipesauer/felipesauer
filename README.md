# Felipe Sauer · Full Stack Developer

**English** · [Português](README.pt-BR.md)

<p>
  <a href="https://www.linkedin.com/in/felipe-sauer/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"></a>
  <a href="https://mnema.work/"><img alt="mnema.work" src="https://img.shields.io/badge/mnema.work-0D1117?style=for-the-badge&logo=googlechrome&logoColor=39D353"></a>
  <a href="https://github.com/felipesauer?tab=followers"><img alt="GitHub followers" src="https://img.shields.io/github/followers/felipesauer?style=for-the-badge&logo=github&label=Followers&color=0D1117&labelColor=0D1117"></a>
</p>

**Open to Full Stack opportunities (remote).** Based in Brazil (UTC-3) · Let's talk on [LinkedIn](https://www.linkedin.com/in/felipe-sauer/).

## `$ whoami`

I'm a **Full Stack Developer** who ships **libraries with zero production dependencies** and **identical APIs across PHP and TypeScript**, held together by shared test vectors and mutation testing. I work end to end: data modeling, API, interface and what the user sees. Strict typing, automated tests and max-level static analysis are not extras here, they are the default.

**I work with coding agents every day, and I review everything they ship.** The tool changes, the judgment does not: architecture, modeling and review are still engineering work. That is why I built [mnema](https://github.com/mnema-work/mnema): a signed record of the decisions behind AI agent work, handed to every session and enforced at the edit.

## `$ ls projects/`

- **[mnema](https://github.com/mnema-work/mnema)** ![stars](https://img.shields.io/github/stars/mnema-work/mnema?style=flat-square&label=%E2%98%85&color=39d353&labelColor=0d1117) — signed, append-only decision records for AI coding agents. CLI and MCP server, plugins for Claude Code, Codex, Copilot CLI, Gemini CLI and more, and an independent Python verifier. *TypeScript*
- **[monitor-sefaz](https://github.com/felipesauer/monitor-sefaz)** ![stars](https://img.shields.io/github/stars/felipesauer/monitor-sefaz?style=flat-square&label=%E2%98%85&color=39d353&labelColor=0d1117) — status page for Brazil's electronic invoice web services: 216 services (NF-e, NFC-e, CT-e, MDF-e, DC-e, BP-e, NFCom and NF3e across all 27 states), multi-source consensus, uptime history and alerts on Discord, Slack and Telegram. Runs as a static site with no server. [Live dashboard →](https://felipesauer.github.io/monitor-sefaz/) *TypeScript · React · Cloudflare Workers*
- **[notagrafo](https://github.com/felipesauer/notagrafo)** ![stars](https://img.shields.io/github/stars/felipesauer/notagrafo?style=flat-square&label=%E2%98%85&color=39d353&labelColor=0d1117) — processes Brazilian NF-e v4.00 invoices into a Neo4j graph: XSD validation against the official schemas, queues, REST API and dashboard. Published as npm packages and Docker images. *TypeScript · Neo4j · Fastify · React*
- **[safeaccess-identum](https://github.com/felipesauer/safeaccess-identum)** ![stars](https://img.shields.io/github/stars/felipesauer/safeaccess-identum?style=flat-square&label=%E2%98%85&color=39d353&labelColor=0d1117) — Brazilian document validation: CPF, CNPJ (including the alphanumeric format), IE for all 27 states, PIX keys and more. One set of parity vectors for both languages. *PHP · TypeScript*
- **[safeaccess-inline](https://github.com/felipesauer/safeaccess-inline)** ![stars](https://img.shields.io/github/stars/felipesauer/safeaccess-inline?style=flat-square&label=%E2%98%85&color=39d353&labelColor=0d1117) — safe queries over untrusted JSON, YAML, XML, TOML and more, with security checks on by default and immutable writes. *PHP · TypeScript*

## `$ stats`

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/stats-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/stats-light.svg">
  <img alt="GitHub stats: languages across my public repos and stars by project, updated daily" src="assets/stats-dark.svg" width="540">
</picture>

## `$ cat stack.txt`

- **Back-end:** ![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white) ![PHP 8.2+](https://img.shields.io/badge/PHP_8.2+-777BB4?style=flat-square&logo=php&logoColor=white) ![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=flat-square&logo=laravel&logoColor=white) ![REST APIs](https://img.shields.io/badge/REST_APIs-6BA539?style=flat-square&logo=openapiinitiative&logoColor=white)
- **Front-end:** ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
- **Data:** ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white) ![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white) ![Neo4j](https://img.shields.io/badge/Neo4j-4581C3?style=flat-square&logo=neo4j&logoColor=white)
- **Infra:** ![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white) ![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=flat-square&logo=cloudflareworkers&logoColor=white) ![Linux](https://img.shields.io/badge/Linux-FCC624?style=flat-square&logo=linux&logoColor=black)
- **Quality:** TypeScript strict, PHPStan max level, mutation testing (Stryker, Infection)
- **AI:** coding agents, MCP, decision auditing

## `$ cat focus.txt`

- Real parity between PHP and TypeScript, proven by the same test vectors in both
- Making AI agent work auditable, reviewable and reversible
- Tools for Brazilian tax and document workflows that teams can rely on
