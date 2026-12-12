# Felipe Sauer · Desenvolvedor Full Stack

[English](README.md) · **Português**

**Aberto a oportunidades Full Stack (remoto).** No Brasil (UTC-3) · Vamos conversar no [LinkedIn](https://www.linkedin.com/in/felipe-sauer/).

## `$ whoami`

Sou um **Desenvolvedor Full Stack** que publica **bibliotecas sem dependências de produção** e com **APIs idênticas em PHP e TypeScript**, garantidas por vetores de teste compartilhados e testes de mutação. Trabalho de ponta a ponta: modelagem de dados, API, interface e o que o usuário vê. Tipagem estrita, testes automatizados e análise estática no nível máximo não são extras aqui, são o padrão.

**Uso agentes de código todos os dias e reviso tudo o que eles entregam.** A ferramenta muda, o julgamento não: arquitetura, modelagem e revisão continuam sendo trabalho de engenharia. Por isso criei o [mnema](https://github.com/mnema-work/mnema): um registro assinado das decisões por trás do trabalho de agentes de IA, entregue a cada sessão e aplicado no momento da edição.

## `$ ls projects/`

- **[mnema](https://github.com/mnema-work/mnema)** — registros de decisão assinados e só de acréscimo para agentes de código de IA. CLI e servidor MCP, plugins para Claude Code, Codex, Copilot CLI, Gemini CLI e outros, e um verificador independente em Python. *TypeScript*
- **[monitor-sefaz](https://github.com/felipesauer/monitor-sefaz)** — status page dos webservices de documentos fiscais eletrônicos do Brasil: 216 serviços (NF-e, NFC-e, CT-e, MDF-e, DC-e, BP-e, NFCom e NF3e nas 27 UFs), consenso entre várias fontes, histórico de uptime e alertas no Discord, Slack e Telegram. Roda como site estático, sem servidor. [Dashboard ao vivo →](https://felipesauer.github.io/monitor-sefaz/) *TypeScript · React · Cloudflare Workers*
- **[notagrafo](https://github.com/felipesauer/notagrafo)** — processa NF-e v4.00 como um grafo no Neo4j: validação contra os XSDs oficiais, filas, API REST e dashboard. Publicado como pacotes npm e imagens Docker. *TypeScript · Neo4j · Fastify · React*
- **[safeaccess-identum](https://github.com/felipesauer/safeaccess-identum)** — validação de documentos brasileiros: CPF, CNPJ (inclusive o formato alfanumérico), IE das 27 UFs, chaves PIX e mais. Um único conjunto de vetores de paridade para as duas linguagens. *PHP · TypeScript*
- **[safeaccess-inline](https://github.com/felipesauer/safeaccess-inline)** — consultas seguras sobre JSON, YAML, XML, TOML e outros formatos não confiáveis, com verificações de segurança ligadas por padrão e escritas imutáveis. *PHP · TypeScript*

## `$ cat stack.txt`

- **Back-end:** Node.js, PHP 8.2+, Laravel, APIs REST
- **Front-end:** React, Next.js, TypeScript, TailwindCSS, Vite
- **Dados:** PostgreSQL, MySQL, Neo4j
- **Infra:** Docker, GitHub Actions, Cloudflare Workers, Linux
- **Qualidade:** TypeScript strict, PHPStan no nível máximo, testes de mutação (Stryker, Infection)
- **IA:** agentes de código, MCP, auditoria de decisões

## `$ cat focus.txt`

- Paridade real entre PHP e TypeScript, comprovada pelos mesmos vetores de teste nas duas
- Tornar o trabalho de agentes de IA auditável, revisável e reversível
- Ferramentas para fluxos fiscais e de documentos brasileiros em que as equipes possam confiar
