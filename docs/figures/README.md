# Figures

Images used in the technical documentation (`MAKILING_Jerlyn_IT110_Documentation.pdf`). Each figure is numbered in the order it appears in the document.

| Figure | File | Caption (planned) | Chapter | Status |
|---|---|---|---|---|
| Figure 1 | `fig1-architecture.png` (source: `fig1-architecture.mmd`) | Architecture (VS Code → Git → GitHub → Vercel → browser) and site map of the one-page site | 3.1 | Done |
| Figure 2 | `fig2-wireframe-desktop.png`, `fig2-wireframe-mobile.png` | Desktop (1440 px) and mobile (390 px) wireframes from Figma | 3.2 | Done |
| Figure 3 | `fig3-mobile-menu.png` | Mobile menu open at 390 px (menu.js) | 4.2 | Done |
| Figure 4 | `fig4-projects-grid.png` | Projects section: three project cards in a CSS Grid at 1440 px | 4.2 | Done |
| Figure 5 | `fig5-form-validation.png` | Contact form showing inline validation errors (form.js) | 4.2 | Done |
| Figure 6 | `fig6-desktop.png`, `fig6-phone.png`, `fig6-phone-live.png` | Finished site on desktop (1440 px) and phone (390 px) | Appendix A | Done |

Figure 2 is exported from the Figma file (https://www.figma.com/design/sbx2kI6fkRWnzH36CZer9V) at 1×. Place the desktop and mobile images side by side under one caption.

Figure 1 is written in Mermaid (`fig1-architecture.mmd`, editable at https://mermaid.live) and rendered to PNG at 2×.

Figures 3–6 were captured from the production build (`npm run preview`, same commit as the live site) in Chrome on 2026-12-26:
- Figures 3, 4 and 5 at 2× pixel density, cropped to the feature.
- Figure 6 full-page images at 1× and 256 colors, to stay under 1 MB each.
- `fig6-phone-live.png` is a screenshot of the live site taken on a real phone.
