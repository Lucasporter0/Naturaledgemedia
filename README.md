
# Natural Edge Media — Next.js + Tailwind (SEO-First)

A production-ready, SEO-optimized website for **Natural Edge Media** using:
- Next.js 14 (App Router)
- Tailwind CSS
- Earth-tone design system
- Rich metadata, JSON-LD, sitemap, robots, OG images
- Accessible, fast, and deployable on **Vercel** via **GitHub**

## Quick Start (GitHub → Vercel, zero config)

1. **Download** this project and unzip it.
2. Create a new repository on GitHub named **natural-edge-media**.
3. Push the code:
   ```bash
   cd natural-edge-media
   npm install
   git init
   git add .
   git commit -m "Initial commit — Natural Edge Media site"
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```
4. Go to **vercel.com/new**, choose your GitHub repo, keep defaults, and deploy.
   - Project name: `natural-edge-media` (so default canonical matches)
   - Framework: Automatically detected (Next.js)
5. Done! Your site will be live at `https://natural-edge-media.vercel.app` (or your custom domain).

> **Contact Form**: To require **no third-party services**, the form opens your email client via `mailto:` (with subject/body prefilled). You can set a real recipient later by changing `CONTACT_EMAIL` in `src/lib/site.ts`. It works without changes, but leaving the recipient blank is intentional to avoid external config.

## Commands

```bash
npm run dev   # start dev server
npm run build # production build
npm start     # run production build locally
npm run lint  # lint
```

## Structure

- `src/app` — App Router pages, API, metadata, sitemap, robots, OG
- `src/components` — UI components
- `src/lib` — SEO + site config
- `src/styles` — Tailwind styles
- `public` — icons and static assets

## Content to Edit (Optional)

- `src/lib/site.ts` — Site name, description, social links, primary email
- Any content blocks (services/portfolio/blog) — ready-to-go defaults provided

