LIGHTWEIGHT STATIC VITE VERSION

This project was converted from SSR/TanStack Start to a simple static React + Vite deployment.

Cloudflare Pages / Vercel settings:
Framework preset: Vite
Install command: npm install
Build command: npm run build
Output directory: dist

Fastest Cloudflare option:
1. Use the separate dist ZIP.
2. Cloudflare Pages > Upload assets.
3. Upload the contents of dist ZIP.

This version removes SSR/server/TanStack Start/Workers configuration to avoid long dependency installs and build failures.
