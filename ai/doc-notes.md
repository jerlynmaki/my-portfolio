# Documentation notes (facts and results only)

Raw material for the technical documentation. These are facts, tables and actual results; the paragraphs in the PDF are written in Jerlyn's own words.

---

## Chapter 1 facts: Introduction

### 1.1 Purpose and scope

**Purpose**
- A one-page personal portfolio for IT 110 (Web Systems and Technologies), Caraga State University, Section IJY11.
- It presents Jerlyn as a BSIT student and full-stack developer: who she is, her projects, skills and certificates, and how to contact her.
- It also shows the course outcomes in practice: design (Figma), build (HTML, CSS, JavaScript with Astro), version control (Git, GitHub) and deployment (Vercel).

**In scope**
- One page with five sections: Home, About, Projects (with Skills), Certificates and Contact, plus a footer.
- A sticky navbar with links to every section, and a mobile menu below 768 px.
- 3 project cards (Color Identifier, CampusCupid, Baklay Butuan) with screenshot, description, tech tags, and live site and repository links.
- 6 skill tiles and 4 certificate cards with links to the issuer's verification page.
- A contact form with validation that opens the visitor's mail app (`mailto:`) with a pre-filled message.
- Responsive layout from 360 px to 1920 px (breakpoints 768 px and 1024 px).
- Hosting on Vercel at https://jerlynmakiling.vercel.app, with automatic deploys from GitHub `main`.

**Out of scope**
- User accounts and login, a database, an admin panel, or any backend/server code.
- Storing form messages: the form only opens the visitor's own mail app; nothing is sent to or saved on a server.
- UI frameworks (React, Vue, Svelte) and CSS frameworks (Tailwind, Bootstrap).
- A custom domain (the free `vercel.app` address is used), a blog, multiple pages, or dark mode.

### 1.2 Objectives (each one can be checked)

1. Design the site in Figma first: desktop (1440 px) and mobile (390 px) frames with a 5-color palette and two typefaces (Fraunces, Inter). → Figure 2
2. Build the site with Astro 7 using semantic HTML, external CSS (Flexbox, Grid, media queries) and plain JavaScript, with no UI or CSS framework. → Chapter 4
3. Add 3 JavaScript features: mobile menu, contact form validation, active-section highlight in the navbar. → FR-05 to FR-07
4. Make the page work on phone, tablet and desktop with no sideways scrolling from 360 to 1920 px. → TC-11
5. Reach Lighthouse (mobile) Accessibility ≥ 95 and Performance ≥ 90. → Table 7 (pre-check: 100 and 95)
6. Track the work in a public GitHub repository with 10+ meaningful commits over several days. → 30 commits over 5 days as of 2026-12-27 (Dec 20, 22, 23, 26, 27)
7. Deploy on Vercel with automatic deploys from `main`, so the live site always matches the latest commit. → Table 5
8. Test the live site and record the actual results, with 0 console errors and 0 broken links. → Tables 6–8

### 1.3 Definitions

| Term | Meaning (facts to put in your own words) |
|---|---|
| Astro | A web framework that builds `.astro` components into plain HTML, CSS and JS files at build time. Used here with no UI framework. |
| Component | A reusable piece of the page in its own file, e.g. `Navbar.astro`, `Projects.astro`. The page (`index.astro`) puts them together. |
| Static site | A site made of ready-made files (HTML, CSS, JS, images) that the server sends as they are; no server code runs for each visitor. `npm run build` creates them in `dist/`. |
| Vercel | A hosting service that builds the site from GitHub and serves it over HTTPS on a global network. Every push to `main` triggers a new deploy. |
| Lighthouse | A tool built into Chrome DevTools that scores a page from 0 to 100 on Performance, Accessibility, Best Practices and SEO. |
| IntersectionObserver | A browser JavaScript API that reports when an element enters or leaves the screen. Used to highlight the nav link of the section in view. |
| Responsive design | A layout that adapts to the screen width; here with mobile-first CSS media queries at 768 px and 1024 px. |
| Semantic HTML | HTML elements that describe their meaning (`header`, `nav`, `main`, `section`, `article`, `footer`, `form`, `label`), which helps screen readers and search engines. |
| Git / GitHub | Git records versions of the code as commits on the computer; GitHub stores the repository online and connects to Vercel. |
| Figma | An online design tool used to make the desktop and mobile wireframes before coding. |
| `mailto:` link | A link that opens the visitor's email app with the address, subject and body already filled in. |
| ARIA | HTML attributes (e.g. `aria-expanded`, `aria-invalid`, `aria-live`) that tell assistive technology the state of an element. |

---

## Chapter 2 facts: Requirements

### 2.1 Users and environment

**Users**
| User | What they need from the site |
|---|---|
| Instructor (Kier Patrick Empang) | Check the four required sections, the design, the live link, the repo link, and that the site works on any device |
| Potential employers, clients and collaborators | Quickly see who Jerlyn is, her skills, her projects (live and code), certificates, and a way to contact her |
| Classmates and other visitors | Browse the projects and certificates, often on a phone |
| Jerlyn (owner and maintainer) | Update content by editing components and pushing to GitHub; Vercel deploys it automatically |

**Visitor environment**
- Any modern browser: Chrome, Edge, Firefox, Safari (desktop and mobile). Tested: Chrome 159 and Edge 159 on Windows 11; a real phone browser on the live site ([phone model and browser]).
- Screen widths 360–1920 px; touch or mouse and keyboard.
- An internet connection. No sign-in and no plug-ins. JavaScript is needed for the menu and form (without it, the nav links still work and the form shows the email address).
- A mail app on the device to send the contact form (`mailto:`).

**Development environment**
- Windows 11, VS Code, Git, Node.js 22 (v22.24.0), npm.
- Astro 7.5.3; fonts `@fontsource-variable/fraunces` and `@fontsource-variable/inter` 5.3.
- Figma (design), GitHub (repository and Actions), Vercel (hosting), Chrome DevTools/Lighthouse and Playwright (testing).

### Table 1: Functional requirements

| ID | Requirement | Priority | Test case(s) |
|---|---|---|---|
| FR-01 | The site is one page with Home, About, Projects (with Skills), Certificates and Contact sections, each reachable from a link in the navbar. | High | TC-01, TC-13 |
| FR-02 | The Home and About sections show Jerlyn's name, role line, short introduction, photo, "View Projects" and "Contact Me" buttons, and education. | High | TC-01, TC-13, TC-14 |
| FR-03 | The Projects section shows 3 project cards (screenshot, description, tech tags, live site and repository links) and 6 skill tiles; the Certificates section shows 4 certificate cards with a link to each certificate. | High | TC-14, TC-16 |
| FR-04 | The Contact section shows the public email and GitHub link, and the footer links to the Figma design and the source code repository. | High | TC-10, TC-16 |
| FR-05 | Below 768 px, a menu button opens and closes the navigation (`aria-expanded`); it closes on a link click, on Esc, and when the window is widened. | High | TC-02, TC-03, TC-04, TC-05 |
| FR-06 | The contact form checks name, email format and a message of at least 10 characters, shows inline errors (`aria-invalid`, `aria-describedby`, `aria-live` status), and when valid opens a pre-filled `mailto:` email. | High | TC-07, TC-08, TC-09, TC-10 |
| FR-07 | The navbar highlights the link of the section currently on screen (IntersectionObserver, `aria-current`). | Medium | TC-06 |

### Table 2: Non-functional requirements

| ID | Category | Requirement | How it is measured | Test case(s) |
|---|---|---|---|---|
| NFR-01 | Responsiveness | The layout works from 360 to 1920 px with no sideways scrolling, using mobile-first media queries at 768 px and 1024 px. | `scrollWidth` = `clientWidth` at 6 widths; real phone check | TC-11 |
| NFR-02 | Accessibility | Semantic HTML, one `<h1>`, alt text on every image, text contrast at least 4.5:1, visible focus ring, touch targets at least 44 × 44 px, keyboard-usable menu and form. | Lighthouse Accessibility ≥ 95; manual checks | TC-03, TC-12, TC-13, TC-14 |
| NFR-03 | Performance | Static files only, self-hosted fonts, images converted to WebP with width and height set and lazy loading below the fold; no image over 300 KB. | Lighthouse Performance ≥ 90; built image sizes | TC-14 |
| NFR-04 | Reliability and maintainability | Served over HTTPS with automatic deploys from `main`; 0 console errors and 0 broken links; organized folders and external CSS; no phone number or private data on the site. | Browser console, link checker, commit/deploy hashes match | TC-15, TC-16, TC-17 |

**Check (step 24):** every FR (FR-01 to FR-07) and NFR (NFR-01 to NFR-04) has at least one test case in Table 6.

---

## Chapter 3 facts: System design

### 3.1 Architecture and site map (Figure 1)

- **Type:** a static one-page site. There is no server code or database: Astro builds everything into plain HTML, CSS, JS and images in `dist/` at build time.
- **Flow (Figure 1, part A):** code in VS Code → `git commit` → `git push` to GitHub → Vercel sees the push to `main`, runs `npm run build` and serves `dist/` → the visitor's browser loads https://jerlynmakiling.vercel.app over HTTPS.
- **Site map (Figure 1, part B):** one page, `index.html`.
  - The sticky navbar links to 5 anchors: `#home`, `#about`, `#projects`, `#certificates`, `#contact`.
  - Projects and Skills share one section (Skills sits inside Projects).
  - The footer at the bottom links to the Figma design and the GitHub repository.
- **Page assembly:** `src/pages/index.astro` places `Hero`, `About`, `Projects` (with `Skills` inside), `Certificates` and `Contact` inside `BaseLayout.astro`. `BaseLayout` adds the `<head>`, skip link, `Navbar` and `Footer`.
- **Outside services:** only links (project sites, GitHub, SoloLearn and Cisco certificate pages, Figma). The contact form sends nothing to a server; it opens the visitor's mail app.

### 3.2 UI design (Figure 2)

- Designed in Figma first: https://www.figma.com/design/sbx2kI6fkRWnzH36CZer9V
- Two frames: Desktop 1440 px wide and Mobile 390 px wide (Figure 2).
- Direction: warm, editorial, cozy-minimal. Serif headlines, generous white space, one dark section to close the page.
- Section order and backgrounds alternate light and dark-ish so each section is easy to tell apart: Home Milk → About Oat → Projects/Skills Milk → Certificates Oat → Contact Espresso → Footer Espresso.
- Desktop layout:
  - Hero: text on the left, photo in an arch shape on the right.
  - About: 2 columns.
  - Projects: 3 cards across.
  - Skills: 3 × 2 tiles.
  - Certificates: 4 cards across.
  - Contact: info on the left, form on the right.
- Mobile layout: everything stacks in one column, buttons go full width, and the nav links move into a full-screen menu. Nothing is hidden on mobile.
- Changes from the first Figma draft (see `ai/DESIGN.md`, section 7): Projects heading "Selected Work"; Certificates section added; footer links kept on the website only.

### Table 3: Design system

| Element | Value | Why (facts) |
|---|---|---|
| Color: Milk | `#FBF7F4` | Page background and text on dark; a warm off-white instead of pure white |
| Color: Oat | `#E8D8CE` | Cards, About and Certificates backgrounds, dividers |
| Color: Rose | `#B98F88` | Accent only: link underlines, hover fills, shapes; text and focus ring only on Espresso |
| Color: Taupe | `#7A6258` | Secondary text on Milk, input borders, secondary button outline |
| Color: Espresso | `#3B2F2A` | Main text, primary button, Contact section and footer; a dark brown instead of black |
| Palette idea | 5 warm neutrals | Calm and personal look; all colors come from one brown/pink family so they always match |
| Contrast (measured, WCAG 2.x) | Espresso on Milk 12.12:1 · Espresso on Oat 9.31:1 · Taupe on Milk 5.31:1 · Rose on Espresso 4.52:1 | All text pairs pass AA (4.5:1). Rose on Milk is only 2.68:1 and Taupe on Oat 4.08:1, so those are never used for text |
| Heading font | Fraunces (variable, self-hosted) | A soft, editorial serif that gives the warm, personal feel |
| Body font | Inter (variable, self-hosted) | A clean sans-serif made for screens; easy to read at 14–16 px. Pairing a serif heading with a sans body gives clear contrast between titles and text |
| Type scale (desktop / mobile, px) | Display 72/44 · H2 48/32 (40 on tablet) · H3 24/22 · Body 16 · Small 14 | Smaller headings on phones so long names don't overflow |
| Spacing | 4, 8, 12, 16, 24, 32, 40, 48, 64, 96, 120 px | A fixed scale keeps gaps consistent |
| Radius | 8 (inputs) · 16 (small cards) · 24 (project cards, form card) · pill (buttons, tags) | Rounded shapes match the soft look |
| Layout | Content max 1200 px; side margin 20 / 40 / 120 px; section padding 72 px mobile / 120 px desktop | Lines don't get too long on big screens; enough breathing room on small ones |
| Breakpoints | 768 px (tablet) and 1024 px (desktop), mobile-first `min-width` queries | Phone styles are the default; larger screens add columns |
| Touch targets | At least 44 × 44 px | Easy to tap on phones (WCAG target size) |
| Focus ring | Espresso on light sections, Rose on Espresso | Always visible for keyboard users |
| Where it lives in code | `src/styles/tokens.css` (CSS custom properties) | The only file with raw hex values; every other file uses the variables |

---

## Chapter 4 facts: Implementation

### Table 4: Tech stack

| Technology | Version | Used for |
|---|---|---|
| HTML (semantic) | HTML5 | Page structure in `.astro` components: `header`, `nav`, `main`, `section`, `article`, `footer`, `form`, `label` |
| CSS | CSS3 | 4 external files in `src/styles/`: Flexbox, CSS Grid, media queries, custom properties |
| JavaScript | ES modules, no libraries | 3 files in `src/scripts/`: mobile menu, form validation, active nav |
| Astro | 7.5.3 | Builds the components into one static `index.html`; `<Image>` turns images into WebP with width and height |
| Fontsource (Fraunces, Inter) | 5.3 | Self-hosted variable fonts (no Google Fonts request) |
| Node.js + npm | 22.24.0 | Runs Astro: `npm run dev`, `npm run build`, `npm run preview` |
| VS Code | — | Code editor |
| Git | — | Version control (commits on the computer) |
| GitHub | — | Public repository `jerlynmaki/my-portfolio`; GitHub Actions runs the `commit-guard` check on every push |
| Vercel | Hobby (free) | Hosting with HTTPS and automatic deploys from `main` |
| Figma | — | Desktop and mobile design before coding |
| Chrome DevTools / Lighthouse | Chrome 159 | Debugging, responsive testing, Lighthouse scores |
| Playwright, linkinator | — | Automated browser tests and link checking (used for testing only, not part of the site) |

### 4.1 Folder structure

Tracked files in the repository (56 files; `node_modules/`, `dist/` and `.astro/` are ignored by `.gitignore`), generated from `git ls-files` on 2026-12-27:

```
my-portfolio/
├── .claude/
│   └── settings.json
├── .githooks/
│   ├── ai-patterns.txt
│   ├── check-ai.sh
│   ├── commit-msg
│   └── pre-commit
├── .github/
│   └── workflows/
│       └── commit-guard.yml
├── ai/
│   ├── CLAUDE.md
│   ├── DESIGN.md
│   ├── doc-notes.md
│   ├── PROMPTS.md
│   └── README.md
├── docs/
│   └── figures/
│       ├── fig1-architecture.mmd
│       ├── fig1-architecture.png
│       ├── fig2-wireframe-desktop.png
│       ├── fig2-wireframe-mobile.png
│       ├── fig3-mobile-menu.png
│       ├── fig4-projects-grid.png
│       ├── fig5-form-validation.png
│       ├── fig6-desktop.png
│       ├── fig6-phone-live.png
│       ├── fig6-phone.png
│       └── README.md
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── cert-css.png
│   │       ├── cert-data-science.png
│   │       ├── cert-html.png
│   │       ├── cert-javascript.png
│   │       ├── profile.png
│   │       ├── project-baklay-butuan.png
│   │       ├── project-campuscupid.png
│   │       └── project-color-identifier.png
│   ├── components/
│   │   ├── About.astro
│   │   ├── Certificates.astro
│   │   ├── Contact.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── Navbar.astro
│   │   ├── Projects.astro
│   │   └── Skills.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro
│   ├── scripts/
│   │   ├── form.js
│   │   ├── menu.js
│   │   └── nav-active.js
│   └── styles/
│       ├── base.css
│       ├── components.css
│       ├── layout.css
│       └── tokens.css
├── .gitattributes
├── .gitignore
├── astro.config.mjs
├── CLAUDE.md
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

What each part holds:
- `src/components/`: 8 components, one per page part.
- `src/layouts/BaseLayout.astro`: the shared `<head>`, navbar and footer.
- `src/pages/index.astro`: the only page.
- `src/styles/`: 4 CSS files loaded in this order: `tokens.css` (variables, 105 lines) → `base.css` (reset, typography, focus, 164) → `layout.css` (container and section backgrounds, 41) → `components.css` (all components, 914).
- `src/scripts/`: `menu.js` (60 lines), `nav-active.js` (41), `form.js` (104).
- `src/assets/images/`: source images that Astro optimizes.
- `public/`: files copied as they are (`favicon.svg`).
- `docs/figures/`: figures for this document.
- `ai/`: project planning notes.
- `.githooks/` and `.github/workflows/`: commit checks.

### 4.2 Key features

**Feature 1: Mobile navigation menu (Figure 3)**
- What it does:
  - Below 768 px the nav links are replaced by a menu button.
  - Tapping it opens a full-screen menu with the 5 links, and the icon changes to an X.
  - The menu closes when the button is tapped again, when a link is tapped (and the page scrolls to that section), when Esc is pressed (focus goes back to the button), or when the window is widened to 768 px or more.
  - The page behind does not scroll while the menu is open.
- Technology:
  - HTML: `<button aria-expanded aria-controls="nav-list">` with a hidden label that switches between "Open menu" and "Close menu".
  - CSS: a media query hides the button from 768 px; the `.is-open` class shows the menu.
  - JS (`menu.js`): click, `keydown` (Escape) and `matchMedia('(min-width: 768px)')` change listeners.
- Tests: TC-02 to TC-05 (FR-05).

**Feature 2: Responsive project, skill and certificate grids (Figure 4)**
- What it does: the cards rearrange to fit the screen:

  | Grid | Phone | Tablet (768 px+) | Desktop (1024 px+) |
  |---|---|---|---|
  | Projects | 1 column | 2 columns | 3 columns |
  | Skills | 1 column | 2 columns | 3 columns |
  | Certificates | 1 column | 2 columns | 4 columns |

  Each project card has a screenshot, description, tech tags, and "Live site" and "Repository" links that open in a new tab.
- Technology:
  - CSS Grid: `grid-template-columns: 1fr` by default, then `repeat(2, 1fr)` and `repeat(3, 1fr)` or `repeat(4, 1fr)` in `min-width` media queries.
  - Card content comes from an array in `Projects.astro` and `Certificates.astro`, looped with `.map()`.
  - Astro `<Image>` converts screenshots to WebP (largest 50 KB) with width, height, alt text and lazy loading; `object-fit: cover` crops them from the top-left.
- Tests: TC-11, TC-14, TC-16 (FR-03, NFR-01, NFR-03).

**Feature 3: Contact form validation (Figure 5)**
- What it does:
  - Checks 3 fields when the visitor leaves a field they typed in (or one already showing an error), and checks all 3 when they press "Send Message":
    - Name: required.
    - Email: required and must look like `name@example.com`.
    - Message: required, at least 10 characters.
  - Errors appear under each field with an icon, and focus moves to the first wrong field.
  - When all fields are valid, it opens the visitor's mail app with an email to `jerlynmakiling0518@gmail.com`, the subject "Portfolio message from {name}", and the message, name and reply email in the body. A thank-you status message then appears.
- Technology:
  - HTML: `<form novalidate>` (turns off the browser's own pop-ups), `<label for>`, `aria-describedby` linking each field to its error, and `<p role="status" aria-live="polite">` so screen readers announce the result.
  - JS (`form.js`):
    - A regular expression for the email format, `aria-invalid="true"` on wrong fields, and `blur` and `submit` listeners.
    - It builds the `mailto:` link with `encodeURIComponent`.
    - The Send button starts disabled and `form.js` turns it on, so the form can't be sent without validation.
  - No server: nothing is stored.
- Tests: TC-07 to TC-10 (FR-06).

**Feature 4 (extra): Active-section highlight in the navbar** (seen in Figure 3, "Home" underlined, and Figure 6)
- What it does: while scrolling, the nav link of the section in the middle of the screen gets a Rose underline.
- Technology:
  - JS (`nav-active.js`): `IntersectionObserver` with `rootMargin: '-50% 0px -50% 0px'`, which watches a thin line across the middle of the screen, so only one section is active at a time.
  - It sets `aria-current="true"` on the active link.
- Tests: TC-06 (FR-07).

---

## Chapter 5 facts: Version control and deployment

### 5.1 Version control (from `git log`, 2026-12-27)

- **Repository:** https://github.com/jerlynmaki/my-portfolio (public), branch `main`
- **Commits:** 30 on `main` as of commit `43d3a37`. Recount just before export with `git rev-list --count HEAD`, because the documentation commits add more.
- **Dates spanned:** 2026-12-20 to 2026-12-27, on 5 different days:

| Day | Commits | Work done that day |
|---|---|---|
| 2026-12-20 | 3 | Repository skeleton, README, commit guards |
| 2026-12-22 | 7 | Figma link and tokens, wireframes, Astro setup, base styles and layout |
| 2026-12-23 | 5 | Navbar and footer, Hero, About, Projects, Skills |
| 2026-12-26 | 12 | Certificates, Contact, responsive pass, JavaScript features, images, local testing, deploy, live checks |
| 2026-12-27 | 3 | Live phone screenshot, Figure 1, documentation notes |

- **Five sample commit messages** (exact text from `git log`):
  - `d633754` Add workflow that checks commits for AI attribution (2026-12-20)
  - `87914ee` Set up Astro project (2026-12-22)
  - `342ffe4` Add projects section with card grid (2026-12-23)
  - `98718b2` Add mobile menu toggle and active nav highlight (2026-12-26)
  - `9b5e793` Remove mailto form action to clear console warning (2026-12-26)
- **Message style:** short, imperative ("Add …", "Fix …", "Remove …"), one commit per build step, no "update" or "changes" messages.
- **Commit guard (one line):** local Git hooks (`commit-msg`, `pre-commit`, turned on with `git config core.hooksPath .githooks`) and a GitHub Actions workflow (`commit-guard`, on every push and pull request) check each commit message and changed file against one shared pattern list; all 25 workflow runs so far passed.
- **`.gitignore`:** `node_modules/`, `dist/`, `.astro/`, `.vercel/`, `.env*`, so only source files are in the repository.

### 5.2 Why Vercel

- Free for personal projects (Hobby plan).
- Connects straight to the GitHub repository; no separate upload step.
- Auto-deploy: every push to `main` builds and publishes the site, so the live site always matches the latest commit.
- HTTPS certificate set up automatically; `http://` redirects to `https://`.
- Detects Astro and fills in the build settings (`npm run build`, output `dist`).
- Gives a clean free address: `jerlynmakiling.vercel.app`.

### 5.3 Deploy steps (as done on 2026-12-26)

Jerlyn: check that these match what you clicked, and fix any step that differs.

1. Pushed the finished, locally tested code to `main` on GitHub (commit `ba0282b`).
2. Signed in to vercel.com with GitHub (Hobby plan).
3. Add New → Project → imported `jerlynmaki/my-portfolio`.
4. Project name `jerlynmakiling`; framework preset Astro (detected); build command `npm run build`; output directory `dist`; no environment variables.
5. Clicked Deploy; the site went live at https://jerlynmakiling.vercel.app.
6. Checked Settings → Domains: `jerlynmakiling.vercel.app` is the production domain.
7. Tested auto-deploy: pushed commit `9071f85` (live link added to the README); Vercel redeployed by itself and reported "Deployment has completed" on the GitHub commit.
8. Checked the live site over HTTPS and confirmed the deployed commit matches GitHub `main` (step 21).

### Table 5: Release info

| Item | Value |
|---|---|
| Live URL | https://jerlynmakiling.vercel.app |
| Repository | https://github.com/jerlynmaki/my-portfolio (public) |
| Hosting | Vercel (Hobby plan), project `jerlynmakiling`, framework preset Astro |
| Build command / output | `npm run build` / `dist` |
| Deploy trigger | Every push to `main` deploys automatically |
| First deployment | 2026-12-26, commit `ba0282b` ("Fix issues found in local testing") |
| Auto-redeploy test | 2026-12-26, commit `9071f85` ("Add live site link to README"): Vercel status "Deployment has completed" on GitHub |
| Tested release | commit `9b5e793` ("Remove mailto form action to clear console warning"), 2026-12-26: the last commit that changed the site's code; all live tests ran on it |
| Latest deployment | commit `43d3a37`, 2026-12-27: Vercel status "Deployment has completed"; the commits after `9b5e793` only add documentation files and figures, so the page is the same |
| Commit check | Local `main`, GitHub `main` and the latest Vercel deployment are the same commit. Check again on the day you submit |
| HTTPS | Valid certificate; `http://` redirects (308) to `https://`; HSTS header set |
| GitHub Actions | `commit-guard` workflow: 25 of 25 runs passed |

---

## Chapter 6 facts: Testing

How the tests were run:
- **Local (step 19):** production build (`npm run build`, then `npm run preview`) in Chrome, automated with Playwright, plus linkinator for links and Lighthouse.
- **Live (step 21):** the same checks again on https://jerlynmakiling.vercel.app in Chrome and Edge.
- **By hand (Jerlyn, still to do):** Firefox, a real phone, one real message through the form, and your own Lighthouse run.

Verify before pasting: every "Actual result" below is from a test that was really run. The cells still in [brackets] are tests not done yet: run them and write what happened, or remove the row.

### 6.1 Table 6: Test cases (local testing, step 19)

- **Date:** 2026-12-26
- **Build tested:** `npm run build` then `npm run preview` (production build)
- **Browser:** Google Chrome (desktop), automated with Playwright, plus the screen widths listed below
- **Result** records what actually happened.

| ID | Feature | Steps | Expected result | Actual result | Result |
|---|---|---|---|---|---|
| TC-01 | Navigation links | Check every nav link target; click "Projects" in the menu | Each link jumps to its section | All 5 links (Home, About, Projects, Certificates, Contact) point to existing section ids; clicking Projects scrolled to the Projects section | Pass |
| TC-02 | Mobile menu open/close | At 390 px, click the menu button twice | Menu opens, then closes; `aria-expanded` changes true/false | Opened with `aria-expanded="true"` and label "Close menu"; closed on second click | Pass |
| TC-03 | Menu: Esc key | Open the menu, press Esc | Menu closes and focus returns to the button | Menu closed; focus was on the menu button | Pass |
| TC-04 | Menu: link click | Open the menu, click a link | Menu closes and page scrolls to the section | Menu closed; page scrolled to Projects | Pass |
| TC-05 | Menu: resize | Open the menu at 390 px, widen to 900 px | Menu closes; links show in a row | Menu closed; links visible in a row | Pass |
| TC-06 | Active nav highlight | Scroll to each of the 5 sections at 1440 px | Only that section's link is marked active | Each time exactly one link had `aria-current="true"`, matching the section | Pass |
| TC-07 | Form: empty submit | Click "Send Message" with all fields empty | 3 error messages; focus on Name | 3 errors shown; focus moved to Name; no email opened | Pass |
| TC-08 | Form: invalid email | Fill name and message, email "not-an-email", submit | Only the email error shows; focus on Email | "Please enter a valid email, like name@example.com." shown; focus on Email | Pass |
| TC-09 | Form: short message | Type "Hi" in Message, leave the field | Message length error | "Please write at least 10 characters." shown | Pass |
| TC-10 | Form: valid submit | Fill all fields correctly, submit | Mail app opens with subject "Portfolio message from {name}" and the message; status message shown | `mailto:jerlynmakiling0518@gmail.com` opened with subject "Portfolio message from Test Visitor" and the message, name and reply email in the body; thank-you status shown | Pass (opening a real mail app on a phone: [to confirm by hand]) |
| TC-11 | Responsive: no sideways scroll | Load the page at 360, 390, 768, 1024, 1440, 1920 px | `scrollWidth` equals `clientWidth` at every width | Equal at all 6 widths | Pass |
| TC-12 | Touch targets | Measure every link, button and field | Each is at least 44 px tall and wide | 3 links were under 44 px before the fix (see issue 4); after the fix none | Pass after fix |
| TC-13 | Headings | Count headings and check each section | One `<h1>`; every section has a heading; no skipped levels | 1 `<h1>`; all 5 sections have an `<h1>`/`<h2>`; order h1 → h2 → h3 | Pass |
| TC-14 | Images | Check every `<img>` and built image size | All have alt text; none over 300 KB | 8 of 8 images have specific alt text; largest built image 50 KB | Pass |
| TC-15 | Console | Load and scroll the page at 390 and 1440 px | No console errors | 0 errors, 0 warnings, 0 failed requests | Pass |
| TC-16 | Links | Run linkinator on the preview | No broken links | 25 links checked: 22 OK; Color Identifier site returned 429 once, then 200 on recheck; 2 broken (issues 7 and 8) | Partial (2 open issues) |
| TC-17 | Privacy | Search the built page for a phone number | No phone number on the site | None found | Pass |

---

### 6.1 (continued) Live site test results (step 21)

- **Date:** 2026-12-26, on https://jerlynmakiling.vercel.app (commit `9b5e793`)
- **Browsers:** Chrome 159 and Edge 159 on Windows 11, desktop (1440 px) and phone (390 px) window sizes

| Check | Chrome | Edge |
|---|---|---|
| Nav links, mobile menu (open, close, Esc, link click, resize) and active highlight | 15/15 pass | 15/15 pass |
| Contact form (empty, invalid email, short message, valid → mailto) | 13/13 pass | 13/13 pass |
| No sideways scroll at 360–1920 px (6 widths) | Pass | Pass |
| All 8 images load after scrolling | Pass | Pass |
| Console errors and warnings | 0 (after issue 13 fix) | 0 (after issue 13 fix) |
| One `<h1>`, one `<main>`, all images have alt text | Pass | Pass |

**Links (linkinator on the live site, 24 links):** 22 OK. Color Identifier live site returned 503 once, then 200 twice on recheck (free host waking up). CampusCupid repository: 404 (issue 7, still open).

**Still to check by hand:** a real phone, Firefox, and sending one real message through the form.

---

### 6.2 Table 7: Compatibility and Lighthouse

#### Lighthouse

Jerlyn's own Lighthouse run (Chrome DevTools, mobile) is the result for the document; the pre-check row is from an automated run on the same day.

| Run | Device | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|---|
| Pre-check (Lighthouse CLI, local preview) | Mobile | 95 | 100 | 100 | 100 |
| Jerlyn's run (Chrome DevTools, local preview) | Mobile | [score] | [score] | [score] | [score] |
| Live site (after step 20) | Mobile | [score] | [score] | [score] | [score] |

Pre-check note: the only audit under 90 was Total Blocking Time (260 ms).

#### Compatibility

| Browser / device | Version | Result | Notes |
|---|---|---|---|
| Google Chrome, Windows 11 (desktop + 390 px phone viewport) | 159.0.8154.113 | Works on the live site (2026-12-26) | Menu 15/15, form 13/13, 6 widths, 0 console errors, all 8 images load |
| Microsoft Edge, Windows 11 (desktop + 390 px phone viewport) | 159.0.4402.72 | Works on the live site (2026-12-26) | Same checks as Chrome, same results |
| Mozilla Firefox | [version] | [to test by hand] | |
| Real phone browser ([phone model], [browser]) | [version] | [to test by hand] | Include sending one real message through the form |

The Chrome and Edge rows are automated tests (Playwright) with the window set to desktop and phone sizes; they are not a real phone.

---

### 6.3 Table 8: Issue log

| # | Problem | Cause | Solution | Status |
|---|---|---|---|---|
| 1 | Mobile wireframe export was 474 px wide instead of 390 px | The decorative circle and the footer text stuck out of the frame | Turned on "Clip content" for the frame, set the footer text to wrap, exported again | Fixed (step 5) |
| 2 | Placeholder text "[FIGMA_LINK]" showed in the Figma footer | Placeholder left over from the generated design | Removed the footer link group from the Figma frames (the website footer keeps the real links) | Fixed (step 5) |
| 3 | Mobile frame showed a "Profile photo" label over the photo, "[Year]" in the education card, and the wrong title on the third certificate | Placeholder layers left over from the generated design | Edited the layers in Figma and exported again | Fixed (step 5) |
| 4 | Header wordmark (28 px) and Contact email and GitHub links (21 px) were shorter than 44 px | Plain text links with no minimum height | Gave them `display: inline-flex` and `min-height: 44px` | Fixed (step 15) |
| 5 | Typing a bad email and clicking "Send Message" straight away did not submit the form | The blur check added an error line, which pushed the button down during the click, so the click missed | Skip the blur check when focus is moving to the submit button (submit checks every field anyway) | Fixed (step 17) |
| 6 | Project screenshots were cut off on the left (CampusCupid headline cut) | Screenshots are about 2:1 but the card slot is 16:10, and the crop was centered | Anchored the crop to the top-left with `object-position: left top` | Fixed (step 18) |
| 7 | CampusCupid "Repository" link returns 404 for visitors | The team repository `it109_ckem1` is private | Ask the repository owner to make it public; if not, show only "Live site" on that card | Open |
| 8 | Canonical URL `https://jerlynmakiling.vercel.app/` returns 404 | The site is not deployed yet | Deployed to Vercel; the URL returns 200 over HTTPS (2026-12-26) | Fixed (step 20) |
| 9 | Link checker reported 429 (Too Many Requests) for the Color Identifier live site | The host limited repeated automated requests | Checked again after a pause: 200 | Not a defect |
| 10 | First link-check run tested the dev server, not the production build | `npm run dev` was already using port 4321, so the preview started on 4322 | Ran the checks again against port 4322 | Resolved |
| 11 | `npm audit` shows 4 moderate warnings (svgo / css-what) | Build-time dependency inside Astro 7 | Not changed: `npm audit fix --force` would downgrade Astro from 7 to 5; the code is not sent to visitors | Accepted |
| 12 | The Home section had no accessible name like the other sections | `aria-labelledby` was missing on `#home` | Added `aria-labelledby="home-title"` and `id="home-title"` on the `<h1>` | Fixed (step 19) |
| 13 | Live site console showed a "Mixed Content" warning about the contact form | On HTTPS, the form's fallback `action="mailto:..."` counts as an insecure form target | Removed the `action`; the Send button starts disabled and `form.js` turns it on, and a `<noscript>` note gives the email address when JavaScript is off | Fixed (step 21) |
| 14 | Link checker reported 503 for the Color Identifier live site | The free Render host was waking up from sleep | Checked again after a pause: 200 | Not a defect |

---

## Chapter 7 facts: Conclusion and recommendations

### Objectives: met or not (checked 2026-12-27)

| # | Objective (from 1.2) | Status | Evidence |
|---|---|---|---|
| 1 | Figma design first (1440 px and 390 px frames, 5 colors, 2 typefaces) | Met | Figure 2; Figma link in the footer |
| 2 | Astro 7, semantic HTML, external CSS (Flexbox, Grid, media queries), plain JS, no frameworks | Met | Table 4; 4 CSS files, 3 JS files; no UI or CSS framework in `package.json` |
| 3 | 3 JavaScript features | Met | TC-02 to TC-10 pass (Features 1–3, plus the active nav) |
| 4 | Works from 360 to 1920 px with no sideways scroll | Met | TC-11; live check at 6 widths in Chrome and Edge |
| 5 | Lighthouse mobile Accessibility ≥ 95 and Performance ≥ 90 | Met in the pre-check (100 and 95); [confirm with your own run] | Table 7 |
| 6 | 10+ meaningful commits over several days | Met: 30 commits on 5 days (recount before export) | Chapter 5, 5.1 |
| 7 | Vercel with auto-deploy; live site matches the latest commit | Met | Table 5 |
| 8 | Live site tested, 0 console errors, 0 broken links | Partly met: 0 console errors and warnings; 1 link still broken (CampusCupid repository, issue 7); Firefox and real phone tests [still to do by hand] | Tables 6–8 |

### Limitations (facts)

- **Static site:** no server code; changing any text, project or certificate means editing the code and pushing a new commit.
- **Form uses `mailto:`:** it only works if the visitor has an email app set up. No message is sent or stored by the site itself, and there is no confirmation that an email was actually sent.
- **The form needs JavaScript:** without it, the Send button stays off and a note shows the email address instead (issue 13 fix).
- **CampusCupid repository link** returns 404 because the team repository is private (issue 7).
- **Project demos on free Render hosting** sleep when unused, so the first visit can be slow or return 503 for a moment (issues 9 and 14).
- **Testing coverage:** automated tests ran in Chrome and Edge on Windows with phone-sized windows. Real-phone and Firefox results depend on your manual tests.
- **Performance:** the only Lighthouse audit under 90 in the pre-check was Total Blocking Time (260 ms).

### Possible next steps (facts to choose from)

- Send form messages through a form service or a small serverless function, so they work without the visitor's mail app.
- Make the CampusCupid repository public, or remove its Repository link.
- Add a custom domain.
- Add a dark mode, or a case-study page for each project.
- Test on more real devices and browsers (Firefox, Safari on iPhone, Android Chrome).
- Keep the content up to date (new projects and certificates) with one commit each.

---

## References (APA 7th, draft)

Keep only the sources you actually used or read, and add any your instructor or the template needs. Alphabetical order, hanging indent of 0.5 in. Every URL was checked and loaded on 2026-12-27.

**Tools and documentation**

- Astro. (n.d.). *Deploy your Astro site to Vercel*. Astro Docs. Retrieved December 27, 2026, from https://docs.astro.build/en/guides/deploy/vercel/
- Astro. (n.d.). *Getting started*. Astro Docs. Retrieved December 27, 2026, from https://docs.astro.build/en/getting-started/
- Astro. (n.d.). *Images*. Astro Docs. Retrieved December 27, 2026, from https://docs.astro.build/en/guides/images/
- Chacon, S., & Straub, B. (2014). *Pro Git* (2nd ed.), Section 8.3: Git hooks. Apress. https://git-scm.com/book/en/v2/Customizing-Git-Git-Hooks
- Figma. (n.d.). *Frames in Figma Design*. Figma Learn. Retrieved December 27, 2026, from https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma-Design
- GitHub. (n.d.). *GitHub Actions documentation*. GitHub Docs. Retrieved December 27, 2026, from https://docs.github.com/en/actions
- Google. (n.d.). *Introduction to Lighthouse*. Chrome for Developers. Retrieved December 27, 2026, from https://developer.chrome.com/docs/lighthouse/overview
- Vercel. (n.d.). *Astro on Vercel*. Vercel Documentation. Retrieved December 27, 2026, from https://vercel.com/docs/frameworks/frontend/astro
- Vercel. (n.d.). *Deploying GitHub projects with Vercel*. Vercel Documentation. Retrieved December 27, 2026, from https://vercel.com/docs/git/vercel-for-github
- World Wide Web Consortium. (2024, December 12). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/

**MDN Web Docs pages (matching the features used)**

- MDN contributors. (n.d.). *ARIA live regions*. MDN Web Docs. Retrieved December 27, 2026, from https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions (form status message)
- MDN contributors. (n.d.). *aria-expanded*. MDN Web Docs. Retrieved December 27, 2026, from https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded (mobile menu)
- MDN contributors. (n.d.). *Client-side form validation*. MDN Web Docs. Retrieved December 27, 2026, from https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation
- MDN contributors. (n.d.). *CSS flexible box layout*. MDN Web Docs. Retrieved December 27, 2026, from https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout
- MDN contributors. (n.d.). *CSS grid layout*. MDN Web Docs. Retrieved December 27, 2026, from https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
- MDN contributors. (n.d.). *Intersection Observer API*. MDN Web Docs. Retrieved December 27, 2026, from https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API (active nav)
- MDN contributors. (n.d.). *`<a>`: The anchor element*. MDN Web Docs. Retrieved December 27, 2026, from https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a (`mailto:` links)
- MDN contributors. (n.d.). *Using media queries*. MDN Web Docs. Retrieved December 27, 2026, from https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries
- MDN contributors. (n.d.). *Window: matchMedia() method*. MDN Web Docs. Retrieved December 27, 2026, from https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia (menu closes at 768 px)

**Fonts and icons**

- Andersson, R. (n.d.). *Inter* [Typeface]. Google Fonts. Retrieved December 27, 2026, from https://fonts.google.com/specimen/Inter
- Fontsource. (n.d.). *Fraunces* and *Inter* [Self-hosted font packages]. Retrieved December 27, 2026, from https://fontsource.org/fonts/fraunces and https://fontsource.org/fonts/inter (you can cite these as two entries if you prefer)
- Lucide contributors. (n.d.). *Lucide* [Icon library, ISC license]. Retrieved December 27, 2026, from https://lucide.dev/ (icons used: menu, x, graduation-cap, mail, github, and the 6 skill icons)
- Undercase Type. (n.d.). *Fraunces* [Typeface]. Google Fonts. Retrieved December 27, 2026, from https://fonts.google.com/specimen/Fraunces

**Optional (only if your text mentions them)**

- Beckwith, J. (n.d.). *linkinator* [Computer software]. GitHub. Retrieved December 27, 2026, from https://github.com/JustinBeckwith/linkinator (link checks, TC-16)
- Makiling, J. (2026). *IT 110 portfolio design* [Figma file]. https://www.figma.com/design/sbx2kI6fkRWnzH36CZer9V
- Microsoft. (n.d.). *Playwright* [Computer software]. Retrieved December 27, 2026, from https://playwright.dev/ (automated browser tests)

Check: confirm the typeface designers (Inter: Rasmus Andersson; Fraunces: Undercase Type) on each Google Fonts page before submitting.

---

## Appendix A: Screenshots (max 1 page)

- Figure 6 (or 7 if a Lighthouse screenshot becomes Figure 6): `docs/figures/fig6-desktop.png` (crop to the top, hero area) next to `docs/figures/fig6-phone-live.png` (real phone, live site).
- Spare: `docs/figures/fig6-phone.png` (full phone page, 390 px).
- Caption idea: finished site on desktop (1440 px) and on a phone (live site, https://jerlynmakiling.vercel.app).

---

## Format checklist (tick in the final Word/Docs file, then in the PDF)

**Page setup**
- [ ] A4 paper, 1-inch margins on all sides
- [ ] Arial 11 for body text, line spacing 1.15
- [ ] 10–12 pages in total (12 is the maximum)

**Front matter**
- [ ] Cover: name, Section IJY11, instructor Kier Patrick Empang, date, live URL, repository URL, phone number
- [ ] Revision history filled in
- [ ] Table of contents updated (right-click → Update field → Update entire table)

**Chapters**
- [ ] Chapters 1–7 all present, every template section filled (1.1–1.3, 2.1–2.3, 3.1–3.3, 4.1–4.2, 5, 6.1–6.3, 7)
- [ ] All paragraphs in your own words
- [ ] Ask the instructor what the rubric's "8 chapters" refers to

**Figures and tables**
- [ ] Figures 1–6 labeled "Figure N. Caption" under each image, numbered in the order they appear, each one mentioned in the text
- [ ] Tables 1–8 labeled "Table N. Title" above each table, numbered in order, each one mentioned in the text
- [ ] Appendix A fits on 1 page

**Clean-up**
- [ ] All green Guide boxes deleted
- [ ] No `[brackets]` left. Still open in these notes: `[phone model and browser]` (2.1), Lighthouse `[score]` cells (Table 7), Firefox and real phone rows (Table 7), TC-10 `[to confirm by hand]` (Table 6), Lighthouse confirmation (Chapter 7)
- [ ] Every "Actual result" is a test you really ran
- [ ] References in APA 7th, alphabetical, hanging indent; only sources you used
- [ ] Every URL in the document opens (live site, repository, Figma)
- [ ] No phone number anywhere except the cover

**Export**
- [ ] File → Save as / Download → PDF, named `MAKILING_Jerlyn_IT110_Documentation.pdf`
- [ ] Open the PDF and check: links clickable, images sharp, no page breaks splitting a table header from its rows
