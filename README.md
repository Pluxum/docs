# Pluxum Website & Docs (`pluxum.dev`)

Combined homepage, documentation site, and human-readable plugin directory for [Pluxum](https://github.com/Pluxum/pluxum), built with **Fumadocs + React Router + Vite + Tailwind CSS v4** and deployed statically on **Netlify**.

## Routes

- `/` & `/zh` — Homepage (English default, Chinese under `/zh`)
- `/docs/*` & `/zh/docs/*` — Self-hosting guide, Plugins SDK, and Reference
- `/plugins` & `/plugins/:id` (plus `/zh/plugins*`) — Static plugin directory built from `https://registry.pluxum.dev`
- `/llms.txt` & `/llms-full.txt` — LLM-ready documentation index and full corpus

## Development

```sh
pnpm install
pnpm dev
```

Build & verify:

```sh
pnpm run types:check
pnpm run lint
pnpm run build
```

### Registry data during build

By default, builds fetch live metadata from `https://registry.pluxum.dev` (override with `PLUXUM_REGISTRY_URL`). If the registry is unreachable or `PLUXUM_REGISTRY_OFFLINE=1` is set, the build gracefully falls back to an embedded snapshot.

## Deployment (Netlify)

Configured in `netlify.toml` (`pnpm run build` → `build/client`, Node 24).

1. Connect the `Pluxum/docs` GitHub repository in Netlify (no GitHub Actions required).
2. Bind custom domain `pluxum.dev` (and optional `docs.pluxum.dev` → `https://pluxum.dev/docs` redirect).
3. *(Optional)* Create a **Netlify Build Hook** if you want `Pluxum/registry` publishes to trigger an automatic rebuild of `/plugins`.
