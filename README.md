# ESA Pages TanStack Solid Start Hybrid Example

Minimal verification example for `@tanstack/solid-start` with Nitro v3 on ESA Pages:

- `/` — Index navigation
- `/ssr` — On-demand SSR with `createServerFn`
- `/ssg` — Build-time prerendered route (`nitro.prerender.routes: ['/ssg']`)
- `/isr` — Nitro `routeRules.isr` (`10s` TTL, `Cache-Tag: isr-demo`)
- `/revalidate`, `/revalidate-shared`, `/revalidate-control` — On-demand revalidation by path & tag (`@alicloud-esa/functions` & `POST /__esa_revalidate`)
- `/api/hello` — TanStack Start Server Route (`server.handlers` GET/POST)
- `/api/revalidate/functions` — Programmatic invalidation via `@alicloud-esa/functions`
