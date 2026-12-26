# Jerlyn Makiling — Portfolio

A one-page personal portfolio for IT 110 (Web Systems and Technologies), built with Astro, HTML, CSS and JavaScript.

## Live site

**https://jerlynmakiling.vercel.app**

Hosted on Vercel. Every push to `main` deploys automatically.

## Figma design

[View the design in Figma](https://www.figma.com/design/sbx2kI6fkRWnzH36CZer9V)

## Tech stack

- Astro (static output, no UI framework)
- HTML (semantic elements in `.astro` components)
- CSS (external files, Flexbox and Grid, media queries)
- JavaScript (plain `.js` files)
- Hosting: Vercel
- Tools: VS Code, Git, GitHub, Figma, Chrome DevTools

## Run locally

Requires Node.js LTS.

```bash
npm install
npm run dev
```

Then open http://localhost:4321 in your browser.

## Git hooks setup

Run this once after cloning to turn on the commit hooks in `.githooks/`:

```bash
git config core.hooksPath .githooks
```

## Folder structure

```
my-portfolio/
├── ai/            # project planning and instruction notes
├── public/        # static files (favicon)
├── src/
│   ├── assets/    # images
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── scripts/   # JavaScript features
│   └── styles/    # CSS files
├── docs/figures/  # figures for the technical documentation
└── README.md
```

## Contact

- Email: jerlynmakiling0518@gmail.com
- GitHub: [github.com/jerlynmaki](https://github.com/jerlynmaki)
