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

## Table 6: Test cases (local testing, step 19)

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

## Table 7: Compatibility and Lighthouse

### Lighthouse

Jerlyn's own Lighthouse run (Chrome DevTools, mobile) is the result for the document; the pre-check row is from an automated run on the same day.

| Run | Device | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|---|
| Pre-check (Lighthouse CLI, local preview) | Mobile | 95 | 100 | 100 | 100 |
| Jerlyn's run (Chrome DevTools, local preview) | Mobile | [score] | [score] | [score] | [score] |
| Live site (after step 20) | Mobile | [score] | [score] | [score] | [score] |

Pre-check note: the only audit under 90 was Total Blocking Time (260 ms).

### Compatibility

| Browser / device | Version | Result | Notes |
|---|---|---|---|
| Google Chrome, Windows 11 (desktop + 390 px phone viewport) | 159.0.8154.113 | Works on the live site (2026-12-26) | Menu 15/15, form 13/13, 6 widths, 0 console errors, all 8 images load |
| Microsoft Edge, Windows 11 (desktop + 390 px phone viewport) | 159.0.4402.72 | Works on the live site (2026-12-26) | Same checks as Chrome, same results |
| Mozilla Firefox | [version] | [to test by hand] | |
| Real phone browser ([phone model], [browser]) | [version] | [to test by hand] | Include sending one real message through the form |

The Chrome and Edge rows are automated tests (Playwright) with the window set to desktop and phone sizes; they are not a real phone.

---

## Table 5: Release info

| Item | Value |
|---|---|
| Live URL | https://jerlynmakiling.vercel.app |
| Repository | https://github.com/jerlynmaki/my-portfolio (public) |
| Hosting | Vercel (Hobby plan), project `jerlynmakiling`, framework preset Astro |
| Build command / output | `npm run build` / `dist` |
| Deploy trigger | Every push to `main` deploys automatically |
| First deployment | 2026-12-26, commit `ba0282b` ("Fix issues found in local testing") |
| Auto-redeploy test | 2026-12-26, commit `9071f85` ("Add live site link to README"): Vercel status "Deployment has completed" on GitHub |
| Tested release | commit `9b5e793` ("Remove mailto form action to clear console warning"), 2026-12-26 |
| Commit check | Local HEAD, GitHub `main` and the Vercel deployment are all `9b5e793` |
| HTTPS | Valid certificate; `http://` redirects (308) to `https://`; HSTS header set |
| GitHub Actions | `commit-guard` workflow passes on every push |

---

## Live site test results (step 21)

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

## Table 8: Issue log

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
