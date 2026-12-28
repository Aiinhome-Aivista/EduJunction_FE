# EduJunction SEO Audit Report

**Website:** https://edujunction.co.in/  
**Audit Date:** 2026-12-19  
**Stack:** React 19 + Vite 6 + TypeScript + Tailwind CSS v4 + React Router v7 (`EduJunction_FE`), Python/Flask (`EduJunction_BE`), LiteSpeed hosting.  
**Rendering Strategy:** Client-side SPA with post-build static meta prerendering (`src/scripts/prerender-meta.mjs`) and `.htaccess` rewrites.

---

## Summary of Findings

| Issue ID | Severity | Affected URL / File | Evidence | Recommended Solution | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| SEO-01 | High | `https://www.edujunction.co.in/*` | Live `curl -sI https://www.edujunction.co.in/` returned `200 OK` instead of `301` to `https://edujunction.co.in/` | Single-hop 301 redirect in `public/.htaccess` (`http` & `www` → `https://edujunction.co.in`) | Implemented in `public/.htaccess` (needs deploy) |
| SEO-02 | High | `/features`, `/free-mock-papers-2027`, `/model-papers-2027`, `/for-everyone` | `index.html` `landingSubPaths` script called `window.history.replaceState(null, '', '/')` on load/pagehide | Keep only alias paths (`/home`, `/actions-demo`) in `landingSubPaths` | Fixed in `index.html` |
| SEO-03 | High | Unknown URLs (e.g. `/nonexistent-seo-test-404`) | Live `curl` returned `200 OK` (`index.html` soft-404); `NotFoundPage.tsx` lacked `noindex` | Serve `404.html` with `R=404` for unknown routes in `.htaccess` and add `robots="noindex, nofollow"` in `NotFoundPage.tsx` | Fixed in `public/.htaccess`, `prerender-meta.mjs`, `NotFoundPage.tsx` |
| SEO-04 | High | `/features`, `/blog`, `/blog/:slug`, `/about`, `/contact`, `/privacy`, `/terms`, `/disclaimer`, `/free-mock-papers-2027`, `/model-papers-2027`, `/for-everyone` | `prerender-meta.mjs` only generated `pricing.html` and `quick-test.html`; crawlers without JS saw homepage meta | Expand `prerender-meta.mjs` & `.htaccess` to all public routes and `/blog/:slug` | Fixed in `prerender-meta.mjs` & `public/.htaccess` |
| SEO-05 | Medium | `/llms.txt`, `/.well-known/ard.json` | Live `curl -sI` returned `200 OK` with `content-type: text/html` (SPA HTML fallback) | Create `public/llms.txt` (`text/plain`) and `public/.well-known/ard.json` (`application/json`) | Fixed (`public/llms.txt`, `public/.well-known/ard.json`) |
| SEO-06 | Medium | `public/sitemap.xml` | Blog article URLs (`/blog/:slug`) from `src/data/blogs.json` were missing | Add all 8 published `/blog/:slug` URLs with real `publishedDate` as `lastmod` | Fixed in `public/sitemap.xml` |
| SEO-07 | Medium | `public/robots.txt` | Only `/admin/` and `/api/` disallowed; private app routes (`/dashboard`, `/reports`, `/login`, `/register`, etc.) not listed | Disallow private/auth routes in `robots.txt` without blocking JS/CSS/media assets | Fixed in `public/robots.txt` |
| SEO-08 | Medium | `src/components/common/SEO.tsx` | Missing `robots` prop for `noindex` control on 404/private pages | Add `robots?: string` prop (default `'index, follow'`) | Fixed in `src/components/common/SEO.tsx` |
| SEO-09 | Medium | `src/components/BlogPage.tsx` | `/blog/:slug` had `BlogPosting` JSON-LD without `BreadcrumbList` or `mainEntityOfPage` | Wrap `BlogPosting` + `BreadcrumbList` in `@graph` | Fixed in `src/components/BlogPage.tsx` |
| PERF-01 | High | `src/main.tsx`, `src/components/LoginPage.tsx` | `GoogleOAuthProvider` wrapped entire app in `main.tsx`, loading Google Sign-In SDK (~104.5KB) on all public pages | Move `GoogleOAuthProvider` into lazy-loaded `LoginPage.tsx` | Fixed in `src/main.tsx` & `LoginPage.tsx` |
| PERF-02 | Medium | `index.html` | `gtag.js` loaded synchronously during initial parse | Defer `gtag.js` script injection until `window.load` + `requestIdleCallback` while keeping `dataLayer` queued | Fixed in `index.html` |
| PERF-03 | Medium | `vite.config.ts` | No `manualChunks` configured for heavy vendor libraries (`recharts`, `jodit`, `motion`) | Add `rollupOptions.output.manualChunks` | Fixed in `vite.config.ts` |
| PERF-04 | Medium | `public/.htaccess` | Static asset cache TTL reported as 7 days | Set 1-year `immutable` cache for hashed JS/CSS/media and `no-cache` for `.html` | Fixed in `public/.htaccess` |
| A11Y-01 | Medium | `src/components/LandingPage.tsx` | Missing `<main>` landmark on homepage | Wrap homepage sections in `<main>...</main>` | Fixed in `src/components/LandingPage.tsx` |
