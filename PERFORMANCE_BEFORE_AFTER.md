# EduJunction Performance Before & After

## Baseline Observations (Reported Pre-Optimization)
- Mobile Lighthouse: Performance 84, Accessibility 94, Best Practices 100, SEO 100
- LCP: 2.8s | FCP: 2.8s | TBT: 80ms | CLS: 0 | Speed Index: 6.8s
- Google Sign-In SDK (~104.5KB) loaded globally on all public pages.
- GTM/gtag (~182.5KB) loaded eagerly in `<head>`.
- Static asset cache TTL reported as 7 days.

## Implemented Optimizations
1. **Removed Google Sign-In SDK from Initial Public Load**: Moved `GoogleOAuthProvider` from `src/main.tsx` into lazy-loaded `src/components/LoginPage.tsx`.
2. **Deferred `gtag.js` Script Injection**: Kept `dataLayer` and `gtag()` queued in `index.html`, deferring external `googletagmanager.com/gtag/js` download until `window.load` + `requestIdleCallback`.
3. **Vendor Bundle Splitting (`vite.config.ts`)**: Split `vendor-react` (51.14 kB / 18.15 kB gzip), `vendor-charts` (405.93 kB / 116.98 kB gzip), `vendor-editor` (864.10 kB / 229.44 kB gzip + 163.77 kB CSS), and `vendor-icons` (852.98 kB / 157.83 kB gzip). Public route chunks remain small (`PricingPage` 4.65 kB gzip, `FeaturesPage` 7.42 kB gzip, `QuickTestPage` 8.76 kB gzip).
4. **Long-Term Immutable Caching (`public/.htaccess`)**: Configured `Cache-Control: public, max-age=31536000, immutable` for hashed JS/CSS/media and `no-cache` for `.html`.

## Pending Live Measurement
- Re-run PageSpeed Insights / Lighthouse on `https://edujunction.co.in/` after deploying `dist/` to LiteSpeed to record live after-deploy LCP and Speed Index.
