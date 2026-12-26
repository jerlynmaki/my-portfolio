# Build script — Jerlyn Makiling IT 110 Portfolio

Run one step per message: **"Hey, proceed with step N"**. Claude does only that step, shows the verify result and a suggested commit message, then stops. You commit it yourself.

Rubric criteria: **D** = Design & web technologies (25) · **Dep** = Deployed online (20) · **G** = GitHub repository (15) · **Doc** = Technical documentation (25) · **P** = Presentation (15)

## Day plan (spreads commits over several days)

| Day | Steps | What gets done |
|---|---|---|
| 1 | 1–3 | Repo, `ai/` folder, commit guards |
| 2 | 4–5 | Figma design + wireframe export |
| 3 | 6–9 | Astro setup, tokens, layout, navbar + footer |
| 4 | 10–14 (with 13b) | The four sections + Certificates |
| 5 | 15–18 | Responsive pass, JavaScript, images |
| 6 | 19–21 | Testing, deploy, live check |
| 7 | 22–23 | Screenshots and diagram |
| 8–9 | 24–27 | Documentation |
| 10 | 28–29 | Presentation and final check |

Days are a guide. What matters is that commits land on at least 5 different real dates. Never backdate.

## Before step 1 (you, once)

1. Install Node.js LTS, Git and VS Code.
2. Set your git identity:
   ```bash
   git config --global user.name "Jerlyn Makiling"
   ```
   ```bash
   git config --global user.email "<your GitHub email or GitHub noreply address>"
   ```
3. Make sure https://github.com/jerlynmaki/my-portfolio exists and is **public**, then clone it:
   ```bash
   git clone https://github.com/jerlynmaki/my-portfolio.git
   ```
4. Copy the `ai/` folder and the root `CLAUDE.md` from this planning session into the cloned folder.
5. Open Claude Code inside `my-portfolio/`.

---

## Phase A — Repository and guards

### Step 1 — Repository skeleton
- **Say:** "Hey, proceed with step 1"
- **Criterion:** G
- **Claude does:**
  - Creates `.gitignore`: `node_modules/`, `dist/`, `.astro/`, `.vercel/`, `.env*`, `.DS_Store`, `Thumbs.db`.
  - Creates `.claude/settings.json` with commit and PR attribution set to empty strings.
  - Writes a short `README.md` with these headings:
    - Project title and one-line description
    - Live site (placeholder)
    - Figma design (placeholder)
    - Tech stack
    - Run locally (`npm install`, `npm run dev`)
    - Git hooks setup (placeholder line, finished in step 2)
    - Folder structure (describe `ai/` as "project planning and instruction notes")
  - Confirms `ai/` and the root `CLAUDE.md` are present and that `ai/` is not ignored.
- **Files:** `.gitignore`, `.claude/settings.json`, `README.md`
- **Verify:** `git status` lists the new files plus `ai/` and `CLAUDE.md`. `git check-ignore ai/CLAUDE.md` prints nothing.
- **Commit:** `Add project skeleton, README and planning notes`

### Step 2 — Local commit guard (git hooks)
- **Say:** "Hey, proceed with step 2"
- **Criterion:** G
- **Claude does:**
  - Creates `.githooks/ai-patterns.txt`:
    - One case-insensitive extended regex per line, no comment lines.
    - Covers co-author trailers that name an AI tool or vendor, AI vendor noreply emails, AI session links, AI session trailers, attribution footers that credit an AI tool, and the robot emoji. Keep each pattern narrow (match the tool name next to the trailer or footer word, never a bare "AI") so normal text does not trip it.
    - This is the **only** file that contains the literal patterns.
  - Creates `.githooks/check-ai.sh` with four modes:
    - `--message <file>` scans a commit message, ignoring `#` comment lines.
    - `--staged` scans added lines in staged files.
    - `--range <a>..<b>` scans commit messages in a range.
    - `--tree` scans all tracked files.
    - Every mode skips `ai-patterns.txt`. It exits 1 and prints the matching line when something is found.
  - Creates `.githooks/commit-msg` (calls `--message "$1"`) and `.githooks/pre-commit` (calls `--staged`).
  - Marks the scripts executable for everyone: `git update-index --chmod=+x` after staging.
  - Activates the hooks: `git config core.hooksPath .githooks`.
  - Replaces the README placeholder with that one-line setup instruction.
- **Files:** `.githooks/ai-patterns.txt`, `.githooks/check-ai.sh`, `.githooks/commit-msg`, `.githooks/pre-commit`, `README.md`
- **Verify:** Claude builds a temporary message file at runtime containing a blocked trailer, then runs `.githooks/commit-msg <tempfile>`. It must exit 1. A clean message must exit 0. No test commit is made.
- **Commit:** `Add git hooks that block AI attribution`

### Step 3 — Remote commit guard (GitHub Actions)
- **Say:** "Hey, proceed with step 3"
- **Criterion:** G
- **Claude does:**
  - Creates `.github/workflows/commit-guard.yml`, triggered on `push` and `pull_request`, with checkout `fetch-depth: 0`.
  - Runs `check-ai.sh --range` on the new commits:
    - Pull requests: base..head.
    - Pushes: before..after, or the full history when `before` is all zeros.
  - Then runs `check-ai.sh --tree`.
  - The job fails on any match. Actions cannot rewrite pushed history, so failing the check is the enforcement.
- **Files:** `.github/workflows/commit-guard.yml`
- **Verify:**
  - Locally: `bash .githooks/check-ai.sh --tree` exits 0.
  - After you push, the repo's **Actions** tab shows a green "commit-guard" run.
- **Commit:** `Add workflow that checks commits for AI attribution`, then push (`git push`).

---

## Phase B — Design

### Step 4 — Build the Figma design and record it
- **Say:** "Hey, proceed with step 4"
- **Criterion:** D, Doc
- **You do first:**
  - Build the Figma file by following `ai/DESIGN.md`, section 6, checklist items 1–14.
  - Share it as "Anyone with the link can view" and paste the link in your message.
  - Mention anything you changed from the spec (fonts, spacing, layout).
- **Claude does:**
  - Replaces `[FIGMA_LINK]` in `ai/CLAUDE.md` and `README.md`.
  - Updates the design system table in `ai/CLAUDE.md` (section 4) and `ai/DESIGN.md` to match what you actually built.
  - If a Figma connector is available, Claude reads the file to confirm colors and text styles match the exact hex values.
- **Files:** `ai/CLAUDE.md`, `ai/DESIGN.md`, `README.md`
- **Verify:** The link opens in a private browser window without logging in. Every color in the Figma file is one of the 5 palette hex values.
- **Commit:** `Add Figma design link and final design tokens`

### Step 5 — Export wireframes for the documentation
- **Say:** "Hey, proceed with step 5"
- **Criterion:** Doc
- **You do:** Export `Desktop — Portfolio` and `Mobile — Portfolio` frames as PNG (1×). Put them in `docs/figures/`.
- **Claude does:**
  - Renames the exports to `fig2-wireframe-desktop.png` and `fig2-wireframe-mobile.png`.
  - Checks file sizes (each under 2 MB; asks you to re-export at a smaller scale if not).
  - Adds a `docs/figures/README.md` that lists each figure and its planned caption number.
- **Files:** `docs/figures/*`
- **Verify:** Both PNGs open and show all four sections.
- **Commit:** `Add desktop and mobile wireframes`

---

## Phase C — Build (HTML, CSS)

### Step 6 — Set up Astro
- **Say:** "Hey, proceed with step 6"
- **Criterion:** D
- **Claude does:**
  - Sets up the Astro **minimal** template in the existing folder, keeping the existing files. No integrations, no UI framework.
  - Sets `site: 'https://jerlynmakiling.vercel.app'` in `astro.config.mjs`.
  - Installs `@fontsource-variable/fraunces` and `@fontsource-variable/inter`.
  - Creates the empty folders from `ai/CLAUDE.md` section 3.
  - Replaces the starter page with a bare `index.astro` that says "Portfolio coming soon".
- **Files:** `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `src/pages/index.astro`, `public/favicon.svg`
- **Verify:** `npm run dev` serves http://localhost:4321 with no console errors. `npm run build` succeeds. `node_modules/` and `dist/` do not show in `git status`.
- **Commit:** `Set up Astro project`

### Step 7 — Design tokens and base styles
- **Say:** "Hey, proceed with step 7"
- **Criterion:** D
- **Claude does:**
  - Writes `src/styles/tokens.css`: CSS custom properties for the 5 colors, the semantic aliases, font families, the type scale (mobile values, then desktop values inside `@media (min-width: 1024px)`), spacing, radius and shadow.
  - Writes `src/styles/base.css`:
    - Reset, body font/colors, heading fonts, links (Espresso + Rose underline)
    - `:focus-visible` rings following the contrast rules
    - `.skip-link`, `.visually-hidden`
    - `prefers-reduced-motion`
  - Writes `src/styles/layout.css`: `.container` (max 1200, side margins 20/40/120), section padding.
- **Files:** `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/layout.css`
- **Verify:** No hex value appears outside `tokens.css`: `grep -rn "#[0-9A-Fa-f]\{6\}" src --include=*.css` shows only `tokens.css`.
- **Commit:** `Add design tokens and base styles`

### Step 8 — Base layout
- **Say:** "Hey, proceed with step 8"
- **Criterion:** D
- **Claude does:** Writes `src/layouts/BaseLayout.astro` with:
  - `<html lang="en">`, charset, viewport, title "Jerlyn Makiling — Portfolio", meta description, canonical URL, Open Graph title/description, favicon
  - Font imports and all CSS imports, in order: tokens → base → layout → components
  - A skip link to `#main`, and a `<slot />` inside `<main id="main">`
  - Uses the layout in `index.astro`
- **Files:** `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/styles/components.css` (empty, with a header comment)
- **Verify:** View source shows one `<main>`, the meta tags, and the fonts loading (DevTools → Network → font).
- **Commit:** `Add base layout with meta tags and fonts`

### Step 9 — Navbar and footer (Figma link + repo URL)
- **Say:** "Hey, proceed with step 9"
- **Criterion:** D
- **Claude does:**
  - `Navbar.astro`:
    - `<header>` with a wordmark linking to `#home`, and a `<nav aria-label="Main">` with links to `#home`, `#about`, `#projects`, `#contact`.
    - A `<button>` hamburger (`aria-controls`, `aria-expanded="false"`, visually hidden label). It is hidden on desktop by CSS; the behavior comes in step 16.
  - `Footer.astro`:
    - `<footer>` with © year (computed at build time) and name.
    - **"Figma design"** link → the Figma URL and **"Source code"** link → https://github.com/jerlynmaki/my-portfolio, both `target="_blank" rel="noopener"`.
    - "Back to top" link.
  - Adds the navbar/footer styles to `components.css` (Flexbox, sticky header).
- **Files:** `src/components/Navbar.astro`, `src/components/Footer.astro`, `src/styles/components.css`, `src/pages/index.astro`
- **Verify:** Both footer links open the correct pages. Nav links jump to (still empty) section anchors. No console errors.
- **Commit:** `Add navbar and footer with design and repo links`

### Step 10 — Home / Hero section
- **Say:** "Hey, proceed with step 10"
- **Criterion:** D
- **Claude does:**
  - `Hero.astro` as `<section id="home">`, containing:
    - The eyebrow "BSIT Student & Full-Stack Developer"
    - `<h1>`: Jerlyn Makiling
    - The tagline
    - The intro paragraph, exactly as written in `ai/DESIGN.md` §3.1
    - Two CTAs: "View Projects" → `#projects`, "Contact Me" → `#contact`
    - The arch photo placeholder
  - Styles: Flexbox two-column from 1024 px, stacked below.
- **Files:** `src/components/Hero.astro`, `src/styles/components.css`, `src/pages/index.astro`
- **Verify:** At 1440 px the photo sits right of the text. At 390 px everything stacks and both buttons are full width. Only one `<h1>` is on the page.
- **Commit:** `Add hero section`

### Step 11 — About section
- **Say:** "Hey, proceed with step 11"
- **Criterion:** D
- **Claude does:**
  - `About.astro` as `<section id="about" aria-labelledby>` with:
    - `<h2>`
    - The about paragraph: Claude asks you for 2–3 sentences in your own words and does not invent them
    - Skill groups as `<ul>` lists (Languages: Python, SQL, C, JavaScript; Focus areas: Full-stack development, UI/UX design)
    - An education card: BSIT, Caraga State University, the years you give
  - Oat background; all text Espresso.
- **Files:** `src/components/About.astro`, `src/styles/components.css`, `src/pages/index.astro`
- **Verify:** The heading order is h1 → h2. The skill tags wrap cleanly at 390 px.
- **Commit:** `Add about section with skills and education`

### Step 12 — Projects section
- **Say:** "Hey, proceed with step 12"
- **Criterion:** D
- **Claude does:**
  - Asks you for 3 projects: title, 1–2 sentence description, tech tags, live link and/or repo link. "This portfolio" can be one of them.
  - Stores them as an array in the component's frontmatter.
  - Renders `<article>` cards in `<section id="projects">` with:
    - An image placeholder
    - `<h3>`, description, tag list
    - Links with descriptive text (e.g. "Repository for [title]", visually shortened)
  - CSS Grid: 1 column, then 2 at 768 px, then 3 at 1024 px.
- **Files:** `src/components/Projects.astro`, `src/styles/components.css`, `src/pages/index.astro`
- **Verify:** Every project link opens the right place. The grid shows 1/2/3 columns at 390/800/1440 px.
- **Commit:** `Add projects section with card grid`

### Step 13 — Skills block
- **Say:** "Hey, proceed with step 13"
- **Criterion:** D
- **Claude does:**
  - Adds the Skills block, still inside the Projects/Skills area. It is its own component with `<h3>` "Skills".
  - Six skill tiles: Full-stack development, Python, SQL, C, JavaScript, UI/UX design. Each has a one-line note you provide.
  - CSS Grid: 1 column, then 2, then 3.
- **Files:** `src/components/Skills.astro`, `src/styles/components.css`, `src/pages/index.astro`
- **Verify:** Six tiles at every width, no overflow.
- **Commit:** `Add skills block`

### Step 13b — Certificates section
- **Say:** "Hey, proceed with step 13b"
- **Criterion:** D
- **Claude does:**
  - `Certificates.astro` as `<section id="certificates" aria-labelledby>` on the Oat background, placed between Projects and Contact.
  - Eyebrow and `<h2>` "Certificates".
  - Stores the 4 certificates from `ai/CLAUDE.md` (title, issuer, year, link) as an array in the frontmatter.
  - Renders one `<article>` card per certificate: an image placeholder (the real images come in step 18), `<h3>` title, issuer, year, and a "View certificate" link (descriptive hidden text, opens in a new tab).
  - CSS Grid: 1 column, then 2 at 768 px, then 4 at 1024 px.
- **Files:** `src/components/Certificates.astro`, `src/styles/components.css`, `src/pages/index.astro`
- **Verify:** Four cards at every width, no overflow. Every "View certificate" link opens the right certificate.
- **Commit:** `Add certificates section`

### Step 14 — Contact section
- **Say:** "Hey, proceed with step 14"
- **Criterion:** D
- **Claude does:**
  - `Contact.astro` as `<section id="contact">` on Espresso, with:
    - Heading and short line
    - Contact list: `mailto:jerlynmakiling0518@gmail.com` and the GitHub profile link. **No phone number.**
    - The form, with `novalidate` and `action="mailto:…"` as a no-JS fallback:
      - `<label>`-wrapped inputs for name, email and message, with `required`, `autocomplete` and `type="email"`
      - An empty error `<p>` per field
      - An `aria-live="polite"` status element
      - A "Send Message" button
- **Files:** `src/components/Contact.astro`, `src/styles/components.css`, `src/pages/index.astro`
- **Verify:** Clicking every label focuses its field. The email link opens a mail app. The focus ring is Rose on the dark background.
- **Commit:** `Add contact section and form markup`

### Step 15 — Responsive pass
- **Say:** "Hey, proceed with step 15"
- **Criterion:** D
- **Claude does:**
  - Reviews all CSS so it is mobile-first with `min-width: 768px` and `min-width: 1024px` queries only.
  - Fixes any overflow and checks touch targets are at least 44 px.
  - Uses Playwright on `npm run preview` to check 360, 390, 768, 1024, 1440 and 1920 px for horizontal scroll: `scrollWidth > clientWidth` must be false.
- **Files:** `src/styles/*.css`
- **Verify:** Claude reports the scroll check result per width; all pass.
- **Commit:** `Refine responsive layout for phone and tablet`

---

## Phase D — JavaScript features

### Step 16 — Mobile menu and active-section highlight
- **Say:** "Hey, proceed with step 16"
- **Criterion:** D
- **Claude does:**
  - `src/scripts/menu.js`:
    - The button toggles the menu open class and `aria-expanded`.
    - The menu closes on link click, Esc and resize to desktop.
    - Focus returns to the button.
  - `src/scripts/nav-active.js`: an IntersectionObserver sets `aria-current="true"` plus an active class on the nav link of the visible section.
  - Loads both from `Navbar.astro`.
- **Files:** `src/scripts/menu.js`, `src/scripts/nav-active.js`, `src/components/Navbar.astro`, `src/styles/components.css`
- **Verify:** At 390 px the menu opens and closes by click and Esc, and screen-reader state changes (`aria-expanded`). Scrolling updates the active link. Console is clean.
- **Commit:** `Add mobile menu toggle and active nav highlight`

### Step 17 — Contact form validation
- **Say:** "Hey, proceed with step 17"
- **Criterion:** D
- **Claude does:**
  - `src/scripts/form.js` validates on submit and on blur:
    - Name is required.
    - Email is required and must be a valid format.
    - Message is required, at least 10 characters.
  - For an invalid field it sets `aria-invalid`, writes the error text and focuses the first invalid field.
  - When everything is valid, it builds a `mailto:` URL with subject "Portfolio message from {name}" and the message body, opens it, and writes a status message.
- **Files:** `src/scripts/form.js`, `src/components/Contact.astro`, `src/styles/components.css`
- **Verify:**
  - An empty submit shows 3 errors.
  - A bad email shows an email error.
  - A valid submit opens the mail app with the fields filled in.
  - No console errors.
- **Commit:** `Add contact form validation`

### Step 18 — Images, alt text, favicon
- **Say:** "Hey, proceed with step 18"
- **Criterion:** D
- **You do first:** Put your profile photo, 3 project screenshots and 4 certificate images in `src/assets/images/`.
- **Claude does:**
  - Replaces the placeholders with Astro `<Image>` (explicit width/height, `loading="lazy"` except the hero photo).
  - Writes specific alt text, e.g. "Portrait of Jerlyn Makiling", "Home page of [project]".
  - Adds a favicon (a monogram SVG in palette colors).
- **Files:** `src/assets/images/*`, components, `public/favicon.svg`
- **Verify:** `npm run build` succeeds, every `<img>` in `dist/index.html` has non-empty alt, and no image is over 300 KB after build.
- **Commit:** `Add profile and project images with alt text`

---

## Phase E — Test and deploy

### Step 19 — Local QA
- **Say:** "Hey, proceed with step 19"
- **Criterion:** D, Doc
- **Claude does:**
  - Runs `npm run build` and `npm run preview`.
  - Checks the console for errors (Playwright).
  - Runs a link checker against the preview (`npx linkinator http://localhost:4321 --recurse`).
  - Checks there is one h1 and every section has a heading.
  - Fixes what fails.
  - Starts `ai/doc-notes.md` with:
    - An **issue log** (problem, cause, solution) for Table 8
    - A **test case table** for Table 6, filled with actual results
- **You do:** Run Chrome DevTools → Lighthouse (mobile) on the preview. Paste the four scores and save a screenshot of them to `docs/figures/`.
- **Files:** fixes as needed, `ai/doc-notes.md`
- **Verify:** 0 console errors, 0 broken links, Lighthouse Accessibility ≥ 95 and Performance ≥ 90 (or the reason is logged).
- **Commit:** `Fix issues found in local testing`

### Step 20 — Deploy to Vercel
- **Say:** "Hey, proceed with step 20"
- **Criterion:** Dep
- **You do (Claude walks you through it):**
  1. Push everything to `main`.
  2. Sign in to vercel.com with GitHub → **Add New → Project** → import `jerlynmaki/my-portfolio`.
  3. Set **Project Name** to `jerlynmakiling`. Framework preset is Astro (auto-detected). Build command: `npm run build`. Output directory: `dist`.
  4. Click **Deploy**.
  5. In **Settings → Domains**, make sure `jerlynmakiling.vercel.app` is the production domain. If it is taken, use `jerlyn-makiling.vercel.app` and tell Claude, so `astro.config.mjs`, README and `ai/CLAUDE.md` get updated.
- **Claude does:** Updates `site` in `astro.config.mjs` if the URL changed, and adds the live link to `README.md` and `ai/CLAUDE.md`.
- **Files:** `README.md`, `ai/CLAUDE.md`, maybe `astro.config.mjs`
- **Verify:** The live URL loads over HTTPS, and the Vercel dashboard shows "Ready" with the same commit as GitHub.
- **Commit:** `Add live site link to README`, then push. This also tests auto-redeploy.

### Step 21 — Verify the live site matches the repo
- **Say:** "Hey, proceed with step 21"
- **Criterion:** Dep, G
- **Claude does:** Gives you a check script:
  - Compare `git rev-parse --short HEAD` with the commit on the Vercel deployment and on GitHub.
  - Open the live site on a real phone and on a desktop in 2 browsers.
  - Click every nav link, CTA, project link, the email link, the GitHub link, and both footer links.
  - Submit the form empty, then valid.
  - Check every image loads.
  - Record each result in `ai/doc-notes.md` (compatibility table for Table 7, release info for Table 5).
- **Files:** `ai/doc-notes.md`
- **Verify:** All checks pass on the live URL, the commit hashes match, and the GitHub Actions badge/run is green.
- **Commit:** `Record live site test results`

---

## Phase F — Documentation (you write the prose)

Claude provides facts, tables and outlines in `ai/doc-notes.md`. **You write every paragraph in the template in your own words.** Claude reviews for accuracy when asked.

### Step 22 — Screenshots for Figures 3–6 and Appendix A
- **Say:** "Hey, proceed with step 22"
- **Criterion:** Doc
- **Claude does:**
  - Uses Playwright on `npm run preview` (the same commit as live) at deviceScaleFactor 2 to capture:
    - `fig6-desktop.png`: 1440 × 900, full page
    - `fig6-phone.png`: 390 × 844, full page
    - `fig3-mobile-menu.png`: menu open at 390 px
    - `fig4-projects-grid.png`
    - `fig5-form-validation.png`: errors showing
  - Saves them in `docs/figures/` and lists the captions in `docs/figures/README.md`.
- **You do:** Take one screenshot of the **live** site on your real phone and add it as `fig6-phone-live.png`.
- **Files:** `docs/figures/*`
- **Verify:** Each image is sharp, cropped to the feature, and under 1 MB.
- **Commit:** `Add screenshots for documentation`

### Step 23 — Figure 1: architecture and site map
- **Say:** "Hey, proceed with step 23"
- **Criterion:** Doc
- **Claude does:**
  - Creates one diagram with two parts:
    - The flow VS Code → Git → GitHub → Vercel (auto-deploy on push to `main`) → visitor's browser
    - The site map: Home, About, Projects/Skills, Contact, Footer links (Figma, repo)
  - Uses FigJam through the Figma connector if available; otherwise a Mermaid file `docs/figures/fig1-architecture.mmd` you render at mermaid.live.
  - Exports `fig1-architecture.png`.
- **Files:** `docs/figures/fig1-architecture.*`
- **Verify:** The diagram is readable when shrunk to half a page width.
- **Commit:** `Add architecture and site map diagram`

### Step 24 — Documentation facts: Chapters 1–2
- **Say:** "Hey, proceed with step 24"
- **Criterion:** Doc
- **Claude does:** Adds to `ai/doc-notes.md`, as bullet facts only:
  - Scope and out of scope
  - Objectives that match the real site (Astro, Vercel)
  - Definitions to add (Astro, component, static site, Vercel, Lighthouse, IntersectionObserver)
  - Users and environment
  - **Table 1** FR-01 to FR-07 (FR-05 mobile menu, FR-06 form validation, FR-07 active nav) and **Table 2** NFR-01 to NFR-04
- **You do:** Write 1.1–2.3 in the template in your own words. Fill the cover, including your phone number, and the revision history.
- **Verify:** Every FR has at least one test case in the Table 6 draft (step 19).
- **Commit:** `Add documentation notes for introduction and requirements`

### Step 25 — Documentation facts: Chapters 3–4
- **Say:** "Hey, proceed with step 25"
- **Criterion:** Doc
- **Claude does:** Adds:
  - **Table 3** (design system with the real values and the "why" facts: warm palette, contrast results, font pairing, breakpoints)
  - **Table 4** (tech stack, each with its use)
  - The real folder tree from `tree`-style output (excluding `node_modules`, `dist`)
  - For Features 1–3: what each does, the technology behind it, and its figure number
- **You do:** Write 3.1–4.2 in your own words. Insert Figures 1–5 with captions.
- **Verify:** The folder tree matches the repo exactly.
- **Commit:** `Add documentation notes for design and implementation`

### Step 26 — Documentation facts: Chapters 5–6
- **Say:** "Hey, proceed with step 26"
- **Criterion:** Doc
- **Claude does:** Adds:
  - Commit count, the dates spanned, and 5 sample commit messages, all from `git log`
  - The guard setup, in one fact line
  - Why Vercel (free, GitHub integration, auto-deploy, HTTPS)
  - Deploy steps as actually done
  - **Table 5**; final **Table 6**, **Table 7**, **Table 8** from the recorded results
- **You do:** Write chapters 5–6 in your own words and paste in the tables.
- **Verify:** Every "Actual result" cell reflects a test you really ran.
- **Commit:** `Add documentation notes for deployment and testing`

### Step 27 — Chapter 7, references, appendix, export PDF
- **Say:** "Hey, proceed with step 27"
- **Criterion:** Doc
- **Claude does:**
  - Lists facts for the conclusion (objectives met or not, limitations: static site, form uses `mailto:`; possible next steps).
  - Drafts the **References** in APA 7th: Astro docs, MDN pages used, Google Fonts (Fraunces, Inter), Fontsource, the icon set, Vercel docs, Figma.
  - Runs a format checklist:
    - A4, Arial 11, 1.15 spacing, 1-inch margins, 10–12 pages
    - Figures 1–6 and Tables 1–8 labeled in order
    - No Guide boxes, no `[brackets]`
    - Table of contents updated
    - Appendix A ≤ 1 page
- **You do:**
  - Write chapter 7 in your own words.
  - Check the references against what you actually used.
  - Export as **`MAKILING_Jerlyn_IT110_Documentation.pdf`**.
  - Ask your instructor what the rubric's "8th chapter" refers to, if still unclear.
- **Verify:** You open the PDF and every item on the format checklist is ticked.
- **Commit:** `Add final documentation notes and references`. Committing the PDF to `docs/` is optional.

---

## Phase G — Presentation and submission

### Step 28 — Presentation prep
- **Say:** "Hey, proceed with step 28 — the time limit is [N] minutes"
- **Criterion:** P
- **Claude does:** Writes `ai/presentation.md`:
  - A timed demo script (live URL first, then phone view, menu, form validation, footer links to Figma and GitHub)
  - Talking points: design choices (palette, contrast, fonts, layout), how it was built (Astro components, external CSS, JS features), how it was deployed (GitHub → Vercel auto-deploy)
  - 10 likely questions, with answers you should be able to give in your own words (e.g. "Why Astro?", "Show me the CSS for the grid", "What happens when you push?")
  - A backup plan if Wi-Fi fails (local `npm run preview` + screenshots)
- **You do:** Rehearse twice with a timer, speaking from memory, not reading.
- **Verify:** The rehearsal fits the time limit, and you can open and explain `menu.js` and `components.css` without notes.
- **Commit:** `Add presentation notes`

### Step 29 — Final submission checklist
- **Say:** "Hey, proceed with step 29"
- **Criterion:** All
- **Claude does:** Runs what it can and marks each item ✅/❌. You confirm the rest.
  - [ ] Live site link works: https://jerlynmakiling.vercel.app (or the final URL)
  - [ ] GitHub repo is **public**, has a short README.md: https://github.com/jerlynmaki/my-portfolio
  - [ ] 10+ meaningful commits over several days (`git log --format="%ad %s" --date=short`)
  - [ ] `.gitignore` used; folders organized; latest commit-guard run is green
  - [ ] Live site matches the latest commit
  - [ ] Site has Home, About, Projects/Skills and Contact sections
  - [ ] All links and images work on the live site; 0 console errors
  - [ ] Footer links to the Figma design and the repo
  - [ ] No phone number anywhere on the site or in the repo (`git grep` for it returns nothing)
  - [ ] Technical documentation PDF uses the IT110 template and is named `MAKILING_Jerlyn_IT110_Documentation.pdf`
  - [ ] Desktop and phone screenshots are in Appendix A
  - [ ] Presentation ready: live demo + how it was built and deployed
  - [ ] Submission form: Jerlyn Makiling · IT 110 - IJY11 · live link · repo link · PDF
- **Commit:** none, unless fixes were needed.
