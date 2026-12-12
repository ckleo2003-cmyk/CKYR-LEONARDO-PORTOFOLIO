# Ckyr M. Leonardo — Virtual Assistant portfolio

Static portfolio for Ckyr M. Leonardo, a virtual assistant for social media management, AI integration, and e-commerce support from the Philippines (GMT+8).

Built with Vite, React, TypeScript, and Tailwind CSS. `npm run build` writes a static `dist/` folder that can be hosted on Vercel or GitHub Pages.

## Edit the site

All copy, accounts, services, tools, live links, contact details, rates, and the portrait live in [`src/data/site.ts`](src/data/site.ts).

- Leave `contact` fields blank or `rates` empty and that block stays off the page. Leave `portrait.src` as `""` to keep the empty headshot frame; set it to fill the frame.
- To add a portrait, put an image in `public/` and set `portrait.src` to the file name, for example `portrait.jpg`.
- Frame every account as day-to-day virtual assistant work.

## Develop

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

`npm run build` typechecks the project, then writes `dist/`.

## Deploy

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow installs dependencies with `npm ci`, builds with `npm run build`, and publishes `dist/` to GitHub Pages.

The site is served at `https://ckleo2003-cmyk.github.io/CKYR-LEONARDO-PORTOFOLIO/`. `vite.config.ts` sets `base: './'`, so asset URLs stay relative and the same build also works on a custom domain.

- **GitHub Pages:** merge to `main`, or run the workflow manually. Set the Pages source to GitHub Actions if the repository does not select it on the first deploy.
- **Vercel:** import the repository and use the Vite preset. Output directory: `dist`.
