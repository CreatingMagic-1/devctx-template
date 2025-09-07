# devctx-template (Supadev v1)

A minimal Supadev-style toolkit you can drop into any repo to generate AI-friendly context:
- **Scanner** (ts-morph) → `.devctx/cards/*`
- **Docs generator** → `.devctx/docs/01-Setup.md`, `02-Architecture.md`
- **Context packer** → `.devctx/context.md`
- **PR CI workflow** → uploads artifacts

## Quick start (use as a template via degit)
```bash
# From your app repo root
npx degit YOUR_GH_USERNAME/devctx-template devctx
cd devctx
npm i
npm run all
# Open ../.devctx/context.md and paste into your AI tool
```

## Scripts
- `npm run scan` – Build code cards from TS/TSX
- `npm run docs` – Generate Setup/Architecture docs
- `npm run push` – Build a single context pack for AI
- `npm run all` – Run scan + docs + push
