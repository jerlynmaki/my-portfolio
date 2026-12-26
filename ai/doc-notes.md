# Documentation notes (facts and results only)

Raw material for the technical documentation. These are facts, tables and actual results; the paragraphs in the PDF are written in Jerlyn's own words.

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
| Google Chrome, Windows (desktop) | [version] | Works (automated tests above) | |
| Microsoft Edge, Windows | [version] | [to test] | |
| Mozilla Firefox | [version] | [to test] | |
| Phone browser ([phone model]) | [version] | [to test] | |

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
