# Maintenance, Asset Swap & Deployment Runbook

## 1. Swapping Hero Spotlight Images & Flagship Exhibition Plates
1. **Hero Spotlight (`public/images/front.jpg` & `public/images/back.jpg`):**
   - Prepare two identically framed images with matching aspect ratio and subject alignment against `#080d0e` shadows.
   - Replace `public/images/front.jpg` (default visible portrait) and `public/images/back.jpg` (spotlight-revealed portrait), and update `public/images/share.jpg` when changing the Open Graph preview.
2. **Flagship Exhibition Plates (`public/images/projects/*.webp`):**
   - Stage crisp `1200x750` (`16:10`) WebP captures (`< 300 KB` each, sanitized of credentials and local paths) matching the `previewImage` paths in `src/data/portfolioData.js`.
3. Run `npm run check` (`npm test && npm run build`) and inspect locally with `npm run preview`.

## 2. Updating Content, Schemas & Resume
- Edit `src/data/portfolioData.js` strictly following `architecture/schemas.md` (zero em-dashes, zero placeholder copy, zero local filesystem paths, `repoUrl: null` for private repositories).
- To update the downloadable resume PDF, replace `public/cv/Zesrab-Tanjeel-Khan_CV.pdf`.
- Run `npm test` to confirm all schema, asset, edge-header, SEO, and hygiene invariants pass.

## 3. Branch Preview Isolation, Edge Hardening & Deployment (`Cloudflare Pages`)
1. **Branch Isolation:**
   - Cycle 03 full redesign: `redesign/cycle-03` -> `https://redesign-cycle-03.zesrab.pages.dev`
   - Staging branch: `dev` -> `https://dev.zesrab.pages.dev`
   - Production branch: `main` -> `https://zesrab.pages.dev`
2. Verify all changes cleanly before pushing (`npm run check`, `gitleaks detect --source . --redact`, and clean `git status`).
3. **Edge Perimeter & SEO Files:**
   - `public/_headers` enforces `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security: max-age=2592000`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`, and strict `Content-Security-Policy` (`default-src 'self'`, `script-src 'self'`, `style-src 'self' https://fonts.googleapis.com`, `style-src-elem 'self' https://fonts.googleapis.com`, `style-src-attr 'unsafe-inline'` for n8n node coordinates only, `font-src 'self' https://fonts.gstatic.com`, `img-src 'self'`, `connect-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, zero `'unsafe-eval'`).
   - `public/404.html` and `public/404.css` disable Cloudflare Pages' default SPA `200` fallback so unmatched paths return fail-closed HTTP `404` with zero inline styles or scripts.
   - `public/robots.txt` and `public/sitemap.xml` advertise `https://zesrab.pages.dev/` and `/cv/Zesrab-Tanjeel-Khan_CV.pdf`.
   - Hashed `/assets/*` bundles cache with `immutable` (`max-age=31536000`); unhashed `/icons/*`, `/images/*`, and `/cv/*` use `must-revalidate` (`max-age=86400`).
4. Verify the preview URL via `/browser` and satisfy **Gate 2** before merging into `main`.
5. **Companion n8n Repository (`zeedan27/n8n-automations`):**
   - Import new workflow exports via `npm run sanitize -- --import <raw.json> workflows/<category>/<slug>.json --name "<Title>"`.
   - Verify `npm run check` passes (`0` credentials, `instanceId`, `webhookId`, or secret hits) before committing and pushing.
6. Cloudflare Pages build settings for `zesrab`:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`

## 4. Rollback Procedure & Numeric Criteria
Trigger rollback immediately if any post-deploy check shows:
- **HTTP 5xx or 404** on `/`, `/cv/Zesrab-Tanjeel-Khan_CV.pdf`, `/robots.txt`, `/sitemap.xml`, or any `/images/projects/*.webp` plate (`> 0` broken core assets vs. `0` baseline).
- **CSP violations or runtime console errors** blocking Google Fonts, Vite JS/CSS bundles, or `#workflows` node positioning (`> 0` errors vs. `0` baseline).
- **Instant CDN Rollback:** In Cloudflare Pages -> **Deployments**, click `...` on the previous known-good deployment -> **Rollback to this deployment** (zero rebuild needed).
- **Git Rollback:** `git revert <commit-sha>` and push to trigger an atomic clean rebuild.
