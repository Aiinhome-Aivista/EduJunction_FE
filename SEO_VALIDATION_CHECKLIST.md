# EduJunction SEO Validation Checklist

## Automated & Local Checks (Completed)
- [x] `npm run lint` (`tsc --noEmit`) passed with 0 errors
- [x] `npm run build` (`vite build && node src/scripts/prerender-meta.mjs`) passed and prerendered 21 HTML files
- [x] `public/robots.txt` updated (allows public content, disallows private/admin/auth routes, references `https://edujunction.co.in/sitemap.xml`)
- [x] `public/sitemap.xml` updated with canonical public routes and 8 `/blog/:slug` URLs
- [x] `public/llms.txt` and `public/.well-known/ard.json` created
- [x] `NotFoundPage.tsx` and `404.html` set to `noindex, nofollow`
- [x] `LandingPage.tsx` wrapped in `<main>` landmark
- [x] `BlogPage.tsx` includes `BlogPosting` + `BreadcrumbList` JSON-LD

## Post-Deploy Manual Checks (Required After Deployment)
- [ ] Verify `curl -sI https://www.edujunction.co.in/` returns `301` → `https://edujunction.co.in/`
- [ ] Verify `curl -sI https://edujunction.co.in/nonexistent-test` returns `404`
- [ ] Verify `https://edujunction.co.in/llms.txt` returns `text/plain` and `https://edujunction.co.in/.well-known/ard.json` returns `application/json`
- [ ] Submit `https://edujunction.co.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools
- [ ] Re-run Lighthouse (Mobile & Desktop) and Rich Results Test on live URLs
