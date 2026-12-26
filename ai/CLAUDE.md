# Project instructions — Jerlyn Makiling IT 110 Portfolio

Read this file at the start of every session. Follow `ai/PROMPTS.md` one step at a time. Only do the step that was asked for ("Hey, proceed with step N"), then stop.

## 1. Project

| Item | Value |
|---|---|
| Course | IT 110 · Web Systems and Technologies, Caraga State University |
| Student | Jerlyn Makiling · Section IJY11 |
| Instructor | Kier Patrick Empang |
| Role line | BSIT Student & Full-Stack Developer |
| Live URL | https://jerlynmakiling.vercel.app (deployed on Vercel, auto-deploys from `main`) |
| Repository | https://github.com/jerlynmaki/my-portfolio |
| Figma design | https://www.figma.com/design/sbx2kI6fkRWnzH36CZer9V |
| Public contact | jerlynmakiling0518@gmail.com · github.com/jerlynmaki |

**Phone number:** it goes in the technical documentation only (cover page). **Never put it on the website, in the README, or in any committed file.** It stays out of this file on purpose.

One-page personal portfolio with four required sections: **Home, About, Projects/Skills, Contact**, plus a footer that links the Figma design and the repo. The Figma design (step 4) also has an extra **Certificates** section between Projects/Skills and Contact.

**Projects (confirmed by Jerlyn, use these and no placeholders for titles and links):**

| # | Title | Live | Repository |
|---|---|---|---|
| 1 | Color Identifier | https://color-identifier-cv.onrender.com | https://github.com/jerlynmaki/color-identifier-cv |
| 2 | CampusCupid | https://campuscupid-9trx.onrender.com/ | https://github.com/Caeilanlightwood77/it109_ckem1/tree/ckem1-campuscupid |
| 3 | Baklay Butuan | https://baklay-butuan-apagari.vercel.app/ | https://github.com/zymmaki/baklay-butuan |

Descriptions and tech tags are still `[placeholders]`: ask Jerlyn for them when the Projects section is built.

Projects section heading: **"Selected Work"** (eyebrow "PROJECTS").

**Certificates (confirmed by Jerlyn):**

| # | Title | Issuer | Year | Certificate link |
|---|---|---|---|---|
| 1 | Introduction to CSS | SoloLearn | 2026 | https://www.sololearn.com/certificates/CC-WCQPTU3O |
| 2 | Introduction to HTML | SoloLearn | 2026 | https://www.sololearn.com/certificates/CC-LNVDN7RO |
| 3 | Introduction to JavaScript | SoloLearn | 2026 | https://www.sololearn.com/certificates/CC-QKLQBL4A |
| 4 | Introduction to Data Science | Cisco Networking Academy | 2025 | https://www.netacad.com/certificates/?issuanceId=b92ca6c6-e58c-4feb-b4ec-d0cf94e2e32d |

Out of scope: user accounts, database, admin panel, backend, UI framework (no React/Vue/Svelte), CSS framework (no Tailwind/Bootstrap).

## 2. Tech stack

- **Astro** (minimal template, static output, no integrations, no UI framework).
- **HTML** in `.astro` components using semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`, `form`, `label`.
- **CSS** in external files under `src/styles/`, imported once in `BaseLayout.astro`. Do **not** use component `<style>` blocks or inline `style=""`. The rubric grades "organized external CSS".
- **JavaScript** in plain `.js` files under `src/scripts/`, loaded with an Astro `<script>` import. Required features:
  1. Mobile menu toggle (`aria-expanded`, closes on link click and on Esc).
  2. Contact form validation (`novalidate`, inline error messages, `aria-invalid`, `aria-describedby`, an `aria-live` status). When the form is valid, it opens the visitor's mail app with a pre-filled `mailto:` link to the public email.
  3. Active-section highlight in the nav (IntersectionObserver).
- **Fonts:** self-hosted with `@fontsource-variable/fraunces` and `@fontsource-variable/inter`.
- **Images:** in `src/assets/images/`, rendered with Astro's `<Image>` (width, height, and `alt` required).
- **Hosting:** Vercel, auto-deploy from `main`.
- **Tools:** VS Code, Git, GitHub, Figma, Chrome DevTools/Lighthouse, Node.js LTS.

## 3. Folder structure

```
my-portfolio/
├── CLAUDE.md                  # pointer to ai/CLAUDE.md
├── ai/                        # AI planning docs (committed, no attribution)
│   ├── CLAUDE.md  PROMPTS.md  README.md  DESIGN.md
│   └── doc-notes.md  presentation.md   # created in steps 19–28
├── .claude/settings.json      # turns off commit/PR attribution
├── .githooks/
│   ├── commit-msg             # blocks attribution in commit messages
│   ├── pre-commit             # blocks attribution in staged files
│   ├── check-ai.sh            # shared scanner used by hooks and the workflow
│   └── ai-patterns.txt        # the single list of blocked patterns
├── .github/workflows/commit-guard.yml
├── public/favicon.svg
├── src/
│   ├── assets/images/
│   ├── components/  Navbar.astro Hero.astro About.astro Projects.astro Skills.astro Certificates.astro Contact.astro Footer.astro
│   ├── layouts/BaseLayout.astro
│   ├── pages/index.astro
│   ├── scripts/  menu.js form.js nav-active.js
│   └── styles/  tokens.css base.css layout.css components.css
├── docs/figures/              # wireframes, screenshots, diagram for the PDF
├── astro.config.mjs           # site: 'https://jerlynmakiling.vercel.app'
├── package.json  package-lock.json
├── .gitignore                 # node_modules/ dist/ .astro/ .vercel/ .env*
└── README.md
```

## 4. Design system

The full spec is in `ai/DESIGN.md`. Confirm these against the final Figma file at step 4 and update this table if Figma differs.

**Colors (exact):**

| Token | Hex | Use |
|---|---|---|
| `--color-milk` | `#FBF7F4` | Page background, text on dark |
| `--color-oat` | `#E8D8CE` | Cards, About background, dividers, muted text on dark |
| `--color-rose` | `#B98F88` | Accent: link underlines, hover fills, shapes; text/focus **only on dark** |
| `--color-taupe` | `#7A6258` | Secondary buttons, input borders, secondary text on Milk only |
| `--color-espresso` | `#3B2F2A` | Main text, primary button, Contact section, footer |

**Contrast rules (measured):**
- Never use Rose text on Milk (2.68:1) or Oat. Links are Espresso text with a Rose underline.
- On Oat, all text is Espresso. Taupe text is allowed on Milk only (5.31:1).
- Focus ring is Espresso on light backgrounds and Rose on Espresso.

**Type:**
- Fraunces for headings, Inter for body.
- Display 72/44, H2 48/32, H3 24/22, body 16, small 14 (desktop/mobile px).

**Layout:**
- Content max width 1200 px. Side margin 120 / 40 / 20 px.
- Breakpoints: **768 px** (tablet) and **1024 px** (desktop), mobile-first `min-width` queries.
- CSS Grid for the card grids; Flexbox for the navbar, rows, and stacks.
- Section padding 120 px desktop / 72 px mobile. Touch targets at least 44 × 44.

**Section backgrounds:** Home Milk → About Oat → Projects/Skills Milk → Certificates Oat → Contact Espresso → Footer Espresso.

**Nav links:** Home, About, Projects, Certificates, Contact.

## 5. Git rules (must follow)

1. **Commits are written as Jerlyn's own work.**
   - No co-author trailers naming an AI tool.
   - No AI session links, AI attribution emails, or "generated by" lines.
   - No AI mentions in commit messages, code comments, README, or docs.
   - The exact blocked patterns live only in `.githooks/ai-patterns.txt`. Do not copy them into any other file.
2. **Claude does not run `git commit` or `git push` unless Jerlyn asks in that message.**
   - At the end of each step, Claude suggests one commit message.
   - Jerlyn commits it herself.
   - If asked to commit, Claude uses Jerlyn's configured git identity and adds no trailers.
3. **Commit message style:**
   - Imperative and specific, under 60 characters. Examples: `Add responsive navbar`, `Fix mobile menu overflow`.
   - Never `update`, `changes`, or `fix stuff`.
4. **One meaningful commit per build step.**
   - Aim for 20+ commits (rubric top mark: 10+).
   - Spread the commits over at least 5 different days, following the day plan in `PROMPTS.md`.
   - Never backdate commits or edit author dates.
5. **Guards:**
   - **Local:** `.githooks/commit-msg` checks the message, and `.githooks/pre-commit` checks staged files. Activate them once per clone with `git config core.hooksPath .githooks` (this line is in README.md).
   - **Remote:** `.github/workflows/commit-guard.yml` runs on every push and pull request. It fails if any new commit message, or any tracked file (including `ai/`), matches a pattern. `ai-patterns.txt` itself is excluded from the scan.
   - **Claude Code:** `.claude/settings.json` sets commit and PR attribution to empty.
   - If a guard fails, fix the message or file. Never bypass with `--no-verify`.
6. Keep `ai/` committed (not in `.gitignore`).

## 6. Rubric (100 pts). Score = (level ÷ 5) × weight

| # | Criterion | Pts | Level 5 needs |
|---|---|---|---|
| 1 | Design & web technologies (CO1) | 25 | Clean, consistent, responsive; all 4 sections; semantic HTML; organized external CSS (Flexbox/Grid, media queries); JS for real features; **no broken links or console errors** |
| 2 | Deployed online (CO2) | 20 | Live on Vercel; works on any device; **matches latest repo commit**; clean URL |
| 3 | GitHub repository (CO2) | 15 | Public, clear name; **10+ meaningful commits over several days**; organized folders; `.gitignore`; README |
| 4 | Technical documentation (CO3) | 25 | All chapters, references, appendices; clear narrative **in own words**; labeled figures; design, development, deployment, testing fully explained |
| 5 | Presentation (CO3) | 15 | Live demo within the time limit; explains design, build, deploy; answers questions confidently |

A missing item (no live link, repo, docs, or presentation) scores **0** for that criterion.

## 7. Technical documentation rules (IT110 template)

- **Chapters:**
  1. Introduction (1.1 Purpose and Scope, 1.2 Objectives, 1.3 Definitions)
  2. Requirements (2.1 Users and Environment, 2.2 FR, 2.3 NFR)
  3. System Design (3.1 Architecture and Site Map, 3.2 UI Design, 3.3 Design System)
  4. Implementation (4.1 Stack and Structure, 4.2 Key Features, at least 3)
  5. Version Control and Deployment
  6. Testing (6.1 Test Cases, 6.2 Compatibility and Lighthouse, 6.3 Issues)
  7. Conclusion and Recommendations
  - Then References (APA 7th) and Appendix A (Screenshots, desktop + phone, max 1 page).
  - The template numbers 7 chapters; the rubric says "8 chapters". Fill every template section and confirm with the instructor.
- **Figures:**
  - Fig 1: architecture + site map
  - Fig 2: desktop + mobile wireframes from Figma
  - Figs 3–5: one per key feature
  - Fig 6: finished site, desktop + phone
- **Tables:**
  - Table 1: FR
  - Table 2: NFR
  - Table 3: design system
  - Table 4: tech stack
  - Table 5: release info
  - Table 6: test cases
  - Table 7: compatibility/Lighthouse
  - Table 8: issue log
- Every image is labeled as a Figure and every table as a Table, numbered in order.
- **Format:**
  - A4, Arial 11, 1.15 spacing, 1-inch margins. About 10 pages, max 12.
  - Fill in the revision history.
  - Delete all green Guide boxes and every `[bracket]`.
- **Cover:** name, section IJY11, instructor, date, live URL, repo URL, and phone number.
- **Own words:**
  - Claude supplies facts, data, tables, outlines, and checklists only.
  - Jerlyn writes every paragraph. Claude does not write narrative prose for the PDF.
  - Claude may review her draft for accuracy.
- **Honest results:** test results record what actually happened.
- **Export as `MAKILING_Jerlyn_IT110_Documentation.pdf`.**

## 8. Working rules for Claude

- Do one step per request. Show the files changed, the verify result, and the suggested commit message, then stop.
- Before editing, read the files the step touches. Keep changes inside the step's scope.
- Code must be explainable by a second-year student. No clever abstractions. Add short comments only where the "why" isn't obvious.
- Never invent content about Jerlyn (projects, dates, experience). Use `[placeholders]` and ask.
- Run `npm run build` after any code step. A step is not done if the build fails or the browser console shows errors.
