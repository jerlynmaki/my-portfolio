# Presentation notes (10-minute live demo)

Facts, order and cues only. Say everything in your own words, speaking from memory, not reading.

---

## Before you start (5 minutes before)

Open these tabs in this order, in one browser window:

1. https://jerlynmakiling.vercel.app (scrolled to the top)
2. The same site with DevTools open and the device toolbar set to 390 px (Ctrl + Shift + M), or your phone ready to show
3. The Figma file: https://www.figma.com/design/sbx2kI6fkRWnzH36CZer9V
4. https://github.com/jerlynmaki/my-portfolio (the commits page)
5. The Vercel dashboard for the `jerlynmakiling` project (Deployments tab)

Also:
- In VS Code, open the project with these files in tabs: `src/pages/index.astro`, `src/components/Navbar.astro`, `src/styles/components.css`, `src/scripts/menu.js`, `src/scripts/form.js`.
- In a terminal, run `npm run preview` once to check it works (backup plan), then leave it running or stop it.
- Close other tabs, chat apps and notifications. Zoom the browser to 110–125% so the room can read it.
- If the form's valid submit opens a mail app, close the draft without sending it during the demo.

---

## Timed demo script

Aim for about 9 minutes, which leaves 1 minute of buffer for questions or a slow page.

| Time | What to show | What to cover (facts) |
|---|---|---|
| 0:00–0:45 | Tab 1, top of the live site | Name, section IJY11, IT 110. A one-page portfolio: who you are, projects, skills, certificates, contact. Live at `jerlynmakiling.vercel.app`, hosted on Vercel. |
| 0:45–2:15 | Scroll slowly from Home to Contact | The 4 required sections (Home, About, Projects/Skills, Contact) plus Certificates. Point at the navbar: it stays at the top (sticky), and the link of the section you're in gets the Rose underline (active highlight, IntersectionObserver). Hover a project card; mention the live site and repository links. |
| 2:15–3:45 | Tab 2, the 390 px phone view (or your real phone) | Layout changes to one column. Open the menu with the button, close it with Esc, open again and tap "Projects": the menu closes and the page scrolls. The button reads "Open menu" or "Close menu" for screen readers (`aria-expanded`). |
| 3:45–5:00 | Contact form (desktop) | Click "Send Message" with empty fields: 3 error messages, focus moves to Name. Type a bad email: only that error shows. Fill everything correctly: the mail app opens with the subject and message filled in (`mailto:`). Nothing is stored on a server. |
| 5:00–5:45 | Footer, then Tab 3 (Figma) | The footer links to the Figma design and the source code. In Figma, show the desktop (1440 px) and mobile (390 px) frames: you designed first, then coded. Palette: Milk, Oat, Rose, Taupe, Espresso. Fonts: Fraunces for headings, Inter for body. |
| 5:45–7:15 | VS Code | `index.astro` puts the components together (Hero, About, Projects + Skills, Certificates, Contact). CSS is in 4 external files: tokens → base → layout → components. Show `.project-grid` in `components.css`: 1 column, 2 from 768 px, 3 from 1024 px. Show `menu.js`: one button, `aria-expanded`, Esc, link click, `matchMedia`. |
| 7:15–8:30 | Tab 4 (GitHub), then Tab 5 (Vercel) | Commit history: 30+ commits over 5 days, one per build step. Push to `main` → Vercel builds (`npm run build` → `dist/`) and deploys on its own. Show that the latest Vercel deployment has the same commit id as GitHub. |
| 8:30–9:15 | Stay on Vercel or the docs | Testing: 17 test cases locally, then again on the live site in Chrome and Edge, 0 console errors. Lighthouse mobile: give your own scores. One issue you fixed (e.g. the form's mixed-content warning, issue 13). One still open: the CampusCupid repo link (private team repo). |
| 9:15–9:30 | Back to Tab 1 | Wrap up in one or two sentences: what you learned or would add next (e.g. a real form backend, a custom domain). Ask for questions. |

**If you're running late:** cut the Figma part to 15 seconds (just show both frames), and skip the Vercel tab (say the commit ids match).

---

## Talking points (facts to explain in your own words)

**Design choices**
- Warm, calm palette of 5 colors, all defined once in `tokens.css`.
- Contrast was measured:
  - Espresso on Milk is 12.12:1, and Taupe on Milk is 5.31:1;
  - Rose on Milk is only 2.68:1, so Rose is never used for text on light backgrounds, only for underlines, shapes and hover;
  - links are Espresso text with a Rose underline.
- Fraunces (a serif with character) for headings, and Inter (clear at small sizes) for body text. Both are self-hosted through Fontsource, so no requests go to Google.
- Mobile-first layout with breakpoints at 768 px and 1024 px, and a content width of up to 1200 px.
- Touch targets are at least 44 × 44 px.

**How it was built**
- Astro builds `.astro` components into plain HTML, CSS and JS at build time. It's a static site with no UI or CSS framework.
- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `footer`, `form`, `label`.
- The CSS is in 4 external files: CSS Grid for the card grids, Flexbox for the navbar, rows and stacks.
- 3 JavaScript files, loaded with an Astro `<script>` import:
  - `menu.js`: the mobile menu;
  - `form.js`: validation and the `mailto:` link;
  - `nav-active.js`: the active-section highlight.
- Images use Astro's `<Image>`, which converts them to WebP, sets their sizes and lazy-loads them.

**How it was deployed**
- Workflow: VS Code → `git commit` → `git push` to GitHub → Vercel builds and deploys automatically → HTTPS at `jerlynmakiling.vercel.app` (Figure 1).
- Commit guard: Git hooks locally and a GitHub Actions workflow on every push.

---

## 10 likely questions (facts for your answer)

1. **"Why Astro instead of plain HTML or React?"**
   - Components keep each section in its own file, so nothing is repeated.
   - It outputs plain static HTML/CSS/JS with no framework code sent to the browser.
   - Built-in image optimization.
   - The course rules don't allow a UI framework; React would add JS the site doesn't need.
2. **"Show me the CSS for the grid."**
   - `components.css`, `.project-grid`:
     - `display: grid; grid-template-columns: 1fr;`
     - at `@media (min-width: 768px)`, `repeat(2, 1fr)`;
     - at `1024px`, `repeat(3, 1fr)`.
   - Skills follow the same pattern (1/2/3 columns). Certificates go 1/2/4.
3. **"What happens when you push?"**
   - GitHub notifies Vercel.
   - Vercel runs `npm run build`, publishes the `dist/` folder, and the new version goes live in about a minute.
   - The commit shows a green Vercel check on GitHub.
   - The commit-guard workflow also runs.
4. **"How does the mobile menu work?"** (open `menu.js`)
   - The button toggles `aria-expanded` between true and false and adds or removes the `is-open` class.
   - It closes on a link click, on Esc (focus goes back to the button), and when the window gets wider than 768 px (`matchMedia`).
5. **"How does the form validation work? Where do the messages go?"**
   - `novalidate` turns off the browser's own popups, and `form.js` checks each field:
     - required fields;
     - an email pattern;
     - a message of at least 10 characters.
   - Errors show under each field, with `aria-invalid` and `aria-describedby` set.
   - When everything is valid, it builds a `mailto:` link, so the visitor's mail app opens with a pre-filled message. No server or database is involved.
6. **"How does the navbar know which section you're in?"**
   - `nav-active.js` uses an `IntersectionObserver` with `rootMargin: '-50% 0px -50% 0px'`. That watches a line across the middle of the screen, so the section crossing that line gets `aria-current="true"` on its link.
7. **"How did you make it responsive?"**
   - Mobile-first CSS: the base styles are for phones, then `min-width` media queries at 768 px and 1024 px.
   - Grid columns change; the menu button appears below 768 px.
   - Tested from 360 to 1920 px with no sideways scroll (TC-11).
8. **"How did you test it? Any bugs?"**
   - 17 test cases (Table 6) on the production build, then again on the live site in Chrome and Edge.
   - Also linkinator for links and Lighthouse.
   - Example fix: a mixed-content console warning from the form's `mailto:` action (issue 13).
   - Still open: the CampusCupid repo link returns 404 because it's a private team repo.
9. **"How does the live site match your repository?"**
   - Vercel deploys from `main`, and the deployment's commit id is the same as the latest commit on GitHub. Show both.
10. **"What would you improve next?"**
    - A form service or serverless function so messages send without a mail app.
    - A custom domain.
    - Dark mode.
    - Case-study pages for the projects.
    - Testing on more real devices.

Also be ready for: "Why these colors?" (warm and calm, contrast measured), "What's in `tokens.css`?" (all colors, fonts, sizes and spacing as CSS variables), "Where's your Figma design?" (footer link), "How many commits?" (30+ over 5 days).

---

## Backup plan (if Wi-Fi or the live site fails)

1. **No internet:**
   - In VS Code's terminal, run `npm run build` then `npm run preview`, and open the local address it prints (usually http://localhost:4321).
   - Do the whole demo there; everything works offline, including the fonts, because they're self-hosted.
   - Say: "This is the same build Vercel serves."
2. **Can't run the project either:** show the screenshots in `docs/figures/` in order:
   - `fig6-desktop.png` (the desktop page);
   - `fig6-phone-live.png` (your phone);
   - `fig3-mobile-menu.png` (menu);
   - `fig5-form-validation.png` (form errors);
   - `fig4-projects-grid.png` (grid);
   - `fig1-architecture.png` (deploy flow).
3. **GitHub or Vercel won't load:** run `git log --oneline` in the terminal to show the commits, and use Figure 1 to explain the deploy.
4. **Phone view:** if the device toolbar acts up, narrow the browser window by hand, or show `fig6-phone-live.png`.

Keep a copy of the `docs/figures/` images on the laptop itself (not only online).

---

## Rehearsal checklist

- [ ] Rehearsal 1 timed: ___ min (target 9, limit 10)
- [ ] Rehearsal 2 timed: ___ min
- [ ] Opened and explained `menu.js` without notes
- [ ] Opened `components.css` and found `.project-grid` and its media queries without notes
- [ ] Answered the 10 questions out loud in your own words
- [ ] Tried the backup plan once (`npm run preview` with Wi-Fi off)
