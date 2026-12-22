# saiweb

Studio Saitama corporate site generated from v0.dev and exported as a static Next.js app.

## Stack

- Next.js + React + TypeScript
- Tailwind CSS, lucide-react, clsx, tailwind-merge
- `next.config.mjs` uses `output: "export"` and unoptimized images
- `sharp` is available for image optimization scripts

## Key commands

- `npm run dev` - Next.js dev server
- `npm run build` - build the subset Japanese fonts (`scripts/build-fonts.mjs`), then static export build
- `npm start` - Next.js start
- `npm run lint` - Next lint
- `npm run optimize-images` - run `scripts/optimize-images.mjs`

## Structure

- `app/` - App Router page, layout, globals
- `components/` - corporate site sections and model viewer
- `lib/` - utilities and works data
- `public/` - images, CNAME, robots, sitemap
- `out/` - generated static output currently present
- `scripts/` - OG/image optimization utilities

## Notes

- The site deploys to GitHub Pages from `main` via `.github/workflows/deploy.yml` (pnpm 9, Node 20). The repository was initialized from v0.dev in 2025-06; v0 has made no commit since. Changes go through a branch and a pull request. See `README.md` for the current layout.
- Build config ignores TypeScript and ESLint build errors; verify manually when changing behavior.
