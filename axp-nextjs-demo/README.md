# AXP-style agent rendering demo (Next.js + Sitecore)

A working reference implementation of the pattern behind Scrunch's Agent Experience
Platform (AXP) — edge detection, adaptive transformation, and human/agent isolation —
built on Next.js middleware and mapped to a Sitecore-style content model.

One content fetch. Two render paths. Nothing forks upstream.

## Why this exists

AI crawlers and agents don't browse a page, they parse it. Navigation chrome,
personalization scripts, and client-side hydration that a human never notices
are pure noise and token cost to a model. This repo shows the standard
architectural fix — dynamic rendering, reborn for the LLM era — as runnable code
rather than a diagram.

```
middleware.ts                 Stage 1: detection, at the edge
lib/
  agent-detection.ts           known AI-crawler classification
  sitecore-content.ts          Stage 2 output: one content fetch, both paths
app/careers/
  page.tsx                     Stage 3: transformation, branches on render mode
scripts/
  test-agents.mjs              proves the switch works, human vs. agent UA
```

## How it works

1. **`middleware.ts`** runs at the edge before the app renders. It reads the
   `user-agent` header, classifies the request, and sets an
   `x-render-mode: agent | human` response header.
2. **`lib/agent-detection.ts`** holds the crawler pattern list (GPTBot,
   PerplexityBot, ClaudeBot, Google-Extended, and others). Swap this for a
   live detection feed in production.
3. **`lib/sitecore-content.ts`** makes a single content fetch — in production,
   your Sitecore Layout Service / Experience Edge GraphQL endpoint. Both render
   paths call this same function, so there's no separate "agent content" to
   author or drift out of sync.
4. **`app/careers/page.tsx`** reads `x-render-mode` and branches:
   - **Human path** — nav, footer, full component tree, ready for
     personalization and client interactivity.
   - **Agent path** — semantic HTML plus a `JobPosting` JSON-LD block, straight
     from the same content object, no chrome, no client JS.

Because both paths read from one `content` object, you can't silently drop a
field from the agent version without it showing up in a diff — that's semantic
parity enforced by the code structure, not just a policy.

## Run it

```bash
npm install
npm run dev
```

Visit [http://localhost:3000/careers](http://localhost:3000/careers) in a
normal browser for the human path.

In a second terminal, prove the agent path works without a browser at all:

```bash
npm run test:agents
```

This sends two requests to `/careers` — one with a normal browser user-agent,
one with a spoofed `GPTBot` user-agent — and prints the `x-render-mode` header
and a snippet of each response body so you can see the switch happen.

## Connecting a real Sitecore instance

Copy `.env.example` to `.env.local` and set:

```
SITECORE_LAYOUT_SERVICE_URL=https://your-instance/sitecore/api/layout/render/jss?...
```

If this is unset, `/careers` serves built-in mock content so the repo runs
standalone with no external dependencies.

## Governance note

Serving different markup to agents than to humans raises the cloaking
question by default. The defensible position this pattern depends on is
**strict semantic parity** — the agent version must carry the same
information as the human version, just in a machine-friendlier container.
Treat that as a hard requirement in code review, not a policy footnote.

## Background reading

- Scrunch AXP Technical Deep Dive — DCX Transform:
  https://www.dcxtransform.ae/insights/scrunch-axp-technical-deep-dive

## License

MIT — use this as a starting point for your own implementation.
