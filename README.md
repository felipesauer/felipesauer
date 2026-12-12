# Felipe Sauer · Full Stack Developer

**English** · [Português](README.pt-BR.md)

**Open to Full Stack opportunities (remote).** Based in Brazil (UTC-3) · Let's talk on [LinkedIn](https://www.linkedin.com/in/felipe-sauer/).

## `$ whoami`

I'm a **Full Stack Developer** who ships **libraries with zero production dependencies** and **identical APIs across PHP and TypeScript**, held together by shared test vectors and mutation testing. I work end to end: data modeling, API, interface and what the user sees. Strict typing, automated tests and max-level static analysis are not extras here, they are the default.

**I work with coding agents every day, and I review everything they ship.** The tool changes, the judgment does not: architecture, modeling and review are still engineering work. That is why I built [mnema](https://github.com/mnema-work/mnema): a signed record of the decisions behind AI agent work, handed to every session and enforced at the edit.

## `$ ls projects/`

- **[mnema](https://github.com/mnema-work/mnema)** — signed, append-only decision records for AI coding agents. CLI and MCP server, plugins for Claude Code, Codex, Copilot CLI, Gemini CLI and more, and an independent Python verifier. *TypeScript*
- **[monitor-sefaz](https://github.com/felipesauer/monitor-sefaz)** — status page for Brazil's electronic invoice web services: 216 services (NF-e, NFC-e, CT-e, MDF-e, DC-e, BP-e, NFCom and NF3e across all 27 states), multi-source consensus, uptime history and alerts on Discord, Slack and Telegram. Runs as a static site with no server. [Live dashboard →](https://felipesauer.github.io/monitor-sefaz/) *TypeScript · React · Cloudflare Workers*
- **[notagrafo](https://github.com/felipesauer/notagrafo)** — processes Brazilian NF-e v4.00 invoices into a Neo4j graph: XSD validation against the official schemas, queues, REST API and dashboard. Published as npm packages and Docker images. *TypeScript · Neo4j · Fastify · React*
- **[safeaccess-identum](https://github.com/felipesauer/safeaccess-identum)** — Brazilian document validation: CPF, CNPJ (including the alphanumeric format), IE for all 27 states, PIX keys and more. One set of parity vectors for both languages. *PHP · TypeScript*
- **[safeaccess-inline](https://github.com/felipesauer/safeaccess-inline)** — safe queries over untrusted JSON, YAML, XML, TOML and more, with security checks on by default and immutable writes. *PHP · TypeScript*

## `$ cat stack.txt`

- **Back-end:** Node.js, PHP 8.2+, Laravel, REST APIs
- **Front-end:** React, Next.js, TypeScript, TailwindCSS, Vite
- **Data:** PostgreSQL, MySQL, Neo4j
- **Infra:** Docker, GitHub Actions, Cloudflare Workers, Linux
- **Quality:** TypeScript strict, PHPStan max level, mutation testing (Stryker, Infection)
- **AI:** coding agents, MCP, decision auditing

## `$ cat focus.txt`

- Real parity between PHP and TypeScript, proven by the same test vectors in both
- Making AI agent work auditable, reviewable and reversible
- Tools for Brazilian tax and document workflows that teams can rely on
