# ekansh09.github.io

Personal site of Ekansh Chauhan, AI Engineer & Cancer Researcher: research, publications, news, consulting and background. Live at [ekansh09.github.io](https://ekansh09.github.io/).

## Stack

- [Astro](https://astro.build) renders the page to static HTML at build time.
- React 19 with the [Astryx](https://www.npmjs.com/package/@astryxdesign/core) design system for every component. The page hydrates when the browser is idle, for the contact form, mobile menu and colour-mode toggle.
- A local Astryx theme, `src/themes/portfolio`, sets a haematoxylin-indigo accent, warm paper surfaces, fluid display type, Newsreader headings and Figtree body text (both self-hosted and preloaded).
- [Motion](https://motion.dev) (`motion/react`) for scroll reveals, the reading-progress bar, the timeline, hover and tilt effects and the expertise marquee. The helpers live in `src/components/motion.tsx`. Everything respects the reader's reduced-motion setting, and no content is hidden in the prerendered HTML.
- `src/components/TissueCanvas.tsx` draws the hero's animated stained-tissue field with its segmentation lens on a canvas. It pauses off screen and in background tabs.
- GitHub Actions builds the site and publishes it to GitHub Pages on every push to `main`.

## Editing content

All content lives in **`src/data/site.ts`**: identity, about text, publications, news, consulting services, education and experience. Edit it and the page follows. Links inside prose are written as `{text, href}` segments.

Images:

1. Put the original in `assets-src/images/...`. Originals are kept but not deployed.
2. Run `npm run images` to write the web versions to `public/images/`: resized WebP files, the 1200×630 link-preview card, and the favicon, touch and manifest icons made from the portrait.
3. For a new publication, name its image in `PUBLICATIONS` by file name without the extension.

The résumé is `public/assets/ekansh_resume.pdf`. Replace the file to update it, keeping the same name.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 22.23 or later) |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run images` | Regenerate web images from `assets-src/images` |
| `npm run doctor` | Astryx checks on the built site (also run in CI) |

After changing `src/themes/portfolio/portfolioTheme.ts`, run `npx astryx theme build src/themes/portfolio/portfolioTheme.ts` and commit the regenerated files beside it.

## Layout

```
src/
  data/site.ts          all content
  components/           page sections (React + Astryx)
  layouts/Base.astro    <head>: SEO, Open Graph, structured data
  pages/                index and 404
  themes/portfolio/     the site theme (source and built output)
public/                 files served as-is (images, icons, manifest, résumé, snake game)
assets-src/images/      original images, not deployed
scripts/                image pipeline and helpers
.github/workflows/      GitHub Pages deployment
```

## Contact form

The form posts to [Web3Forms](https://web3forms.com) with a public access key. The key only allows delivery to the site owner's inbox.

## Licence

MIT. Feel free to reuse the code; attribution is appreciated. The content, photographs and publication images are not covered by the licence.
