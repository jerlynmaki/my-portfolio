# Jerlyn Makiling — Portfolio Design Spec (Figma)

Direction: warm, editorial, cozy-minimal. Serif headlines, generous white space, one dark section to close the page.
Frames: **Desktop 1440 px** and **Mobile 390 px**, five sections each (Home, About, Projects/Skills, Certificates, Contact) + footer. Certificates is an extra section on top of the four required ones.

**Figma file:** https://www.figma.com/design/sbx2kI6fkRWnzH36CZer9V (built at step 4 with the Portfolio Builder plugin, then edited by hand; see section 7).

---

## 1. Foundations

### 1.1 Color — exact palette

| Variable (Palette collection) | Hex | Role |
|---|---|---|
| `palette/milk` | `#FBF7F4` | Main page background, lightest surface, text on dark |
| `palette/blush-oat` | `#E8D8CE` | Cards, alternate section background, dividers, muted text on dark |
| `palette/dusty-rose` | `#B98F88` | Accent: link underlines, hover fills, decorative shapes, focus ring on dark |
| `palette/cocoa-taupe` | `#7A6258` | Secondary buttons, input borders, secondary text (on Milk only) |
| `palette/espresso-brown` | `#3B2F2A` | Main text, primary button, dark section, footer |

### 1.2 Contrast rules (measured, WCAG 2.x)

| Foreground on background | Ratio | Allowed use |
|---|---|---|
| Espresso on Milk | 12.12 | Any text |
| Espresso on Blush Oat | 9.31 | Any text (all text on Oat cards/sections) |
| Milk on Espresso | 12.12 | Any text |
| Blush Oat on Espresso | 9.31 | Muted text on dark |
| Milk on Cocoa Taupe | 5.31 | Button labels, text on dark cards |
| Cocoa Taupe on Milk | 5.31 | Secondary text, tag text, input borders |
| Dusty Rose on Espresso | 4.52 | Text accent and focus ring **on dark only** (just passes) |
| Espresso on Dusty Rose | 4.52 | Button label on a Rose hover fill |
| Cocoa Taupe on Blush Oat | 4.08 | **No small text.** On Oat, use Espresso |
| Dusty Rose on Milk | 2.68 | **Never text, never a focus ring, never a control border.** Decorative only (underlines under Espresso text, shapes) |
| Dusty Rose on Blush Oat | 2.06 | Decorative only |
| Blush Oat on Milk | 1.30 | Decorative dividers / card edges only |

Rules that follow:
1. **Dusty Rose is decoration and hover on light backgrounds, never text.** Links are Espresso text with a 2 px Dusty Rose underline. On the dark Contact section and footer, Rose may be text and the focus ring.
2. **On Blush Oat, all text is Espresso.** Cocoa Taupe secondary text is allowed on Milk only.
3. **Focus ring on light = Espresso; on dark = Dusty Rose.**
4. **Form inputs use a Cocoa Taupe border.**
5. Icons in Dusty Rose must always sit next to a text label (decorative), never alone.

### 1.3 Semantic color variables (Tokens collection, aliased to Palette)

| Token | Alias of |
|---|---|
| `surface/page` | milk |
| `surface/alt` | blush-oat |
| `surface/card` | blush-oat (on Milk sections) |
| `surface/card-on-alt` | milk (cards placed on an Oat section) |
| `surface/dark` | espresso-brown |
| `surface/dark-card` | cocoa-taupe |
| `text/primary` | espresso-brown |
| `text/secondary` | cocoa-taupe (Milk backgrounds only) |
| `text/on-dark` | milk |
| `text/on-dark-muted` | blush-oat |
| `text/on-dark-accent` | dusty-rose |
| `action/primary` | espresso-brown |
| `action/primary-hover` | dusty-rose (label switches to Espresso) |
| `action/secondary-border` | cocoa-taupe |
| `accent/default` | dusty-rose |
| `border/subtle` | blush-oat |
| `border/strong` | cocoa-taupe |
| `focus/ring` | espresso-brown |
| `focus/ring-on-dark` | dusty-rose |

Apply only **Tokens** to designs; the Palette collection stays as the source and is hidden from publishing.

### 1.4 Typography

Fonts: **Fraunces** (headings, weights 500/600, optical size on) and **Inter** (body/UI, 400/500/600). Both are free on Google Fonts. You can swap Fraunces for Playfair Display if you like it better; keep the same scale.

| Text style | Font | Desktop size / line height | Mobile size / line height | Notes |
|---|---|---|---|---|
| `Desktop/Display` · `Mobile/Display` | Fraunces 600 | 72 / 80 (−1% tracking) | 44 / 50 | Hero name only |
| `Desktop/H2` · `Mobile/H2` | Fraunces 500 | 48 / 56 | 32 / 40 | Section titles |
| `Desktop/H3` · `Mobile/H3` | Fraunces 600 | 24 / 32 | 22 / 30 | Card titles, sub-heads |
| `Desktop/Body Large` · `Mobile/Body Large` | Inter 400 | 20 / 32 | 18 / 28 | Tagline, intro paragraph |
| `Body/Regular` | Inter 400 | 16 / 26 | 16 / 26 | Default text |
| `Body/Small` | Inter 400 | 14 / 22 | 14 / 22 | Card descriptions, footer |
| `Label/Eyebrow` | Inter 600, UPPERCASE, +12% tracking | 13 / 16 | 12 / 16 | Above section titles: `text/secondary` on Milk, `text/primary` on Blush Oat |
| `Label/Button` | Inter 600 | 16 / 24 | 16 / 24 | Buttons |
| `Label/Nav` | Inter 500 | 15 / 24 | 24 / 32 (menu overlay uses Fraunces 500) | Nav links |
| `Label/Tag` | Inter 500 | 13 / 16 | 13 / 16 | Skill pills, tech tags |
| `Label/Field` | Inter 600 | 14 / 20 | 14 / 20 | Form labels |

Body text measure: max **640 px** wide (about 65–75 characters).

### 1.5 Spacing, radius, effects (number variables)

- **Spacing** (`space/…`): 4, 8, 12, 16, 24, 32, 40, 48, 64, 96, 120
- **Radius** (`radius/…`): `sm` 8 (inputs), `md` 16 (small cards), `lg` 24 (project cards, form card), `pill` 999
- **Effect style** `Shadow/Card`: drop shadow 0 / 8 / 24, `#3B2A20` at 8%. Use sparingly: cards only, and only on hover.
- **Section padding**: desktop 120 top/bottom; mobile 72 top/bottom.

### 1.6 Layout grids (grid styles)

| Grid style | Columns | Width | Margin | Gutter | Column |
|---|---|---|---|---|---|
| `Grid/Desktop 12` | 12, stretch | 1440 frame | 120 | 24 | 78 |
| `Grid/Mobile 4` | 4, stretch | 390 frame | 20 | 16 | 75.5 |

Desktop content width = **1200 px**. Useful spans: 4 cols = 384, 5 cols = 486, 6 cols = 588, 7 cols = 690.

---

## 2. Components (page "Components")

Build these in this order; later components nest earlier ones. Every component uses Auto Layout, token variables for color, and text styles for type.

### 2.1 `Button`
- **Auto Layout:** horizontal, padding 14 × 28 (M) / 10 × 20 (S), gap 8, hug × hug, center aligned. Radius `pill`.
- **Properties:** `Variant` = Primary / Secondary / Link · `State` = Default / Hover / Focus / Disabled · `Size` = M / S · `On dark` = false / true · `Label` (text prop) · `Icon right` (boolean + instance swap, default arrow).
- Primary: fill `action/primary` (Espresso), label `text/on-dark`. Hover → fill `action/primary-hover` (Dusty Rose) and label `text/primary`.
- Secondary: no fill, 1.5 px inside stroke `action/secondary-border` (Cocoa Taupe), label `text/primary`. Hover → fill `surface/alt`.
- Link: no padding; label `text/primary` with 2 px `accent/default` underline (bottom stroke or text decoration). Hover → underline turns `text/primary` (Espresso).
- On dark = true: Primary becomes Milk fill + Espresso label (hover: Dusty Rose fill); Secondary becomes Milk stroke + Milk label; Link becomes Milk label with Rose underline.
- Focus: add 3 px `focus/ring` (or `focus/ring-on-dark` when On dark = true) outer stroke offset 2 px (put a wrapper frame with 2 px padding if you need the offset).
- Disabled: 40% opacity.
- Minimum height 48 (M) / 40 (S); mobile full-width use = set the instance to **Fill container**.

### 2.2 `Nav Link`
- Text `Label/Nav`, `text/primary`, padding 8 × 4.
- `State` = Default / Hover / Active. Active and Hover: 2 px `accent/default` bottom stroke.

### 2.3 `Navbar`
- `Breakpoint` = Desktop / Mobile · `Scrolled` = false / true.
- **Desktop:** horizontal AL, width 1440 (fill), height 80, padding 0 × 120, space-between, center aligned.
  - Left: wordmark "Jerlyn Makiling" (Fraunces 600, 22) or monogram "JM".
  - Right: horizontal AL gap 32 with 5 `Nav Link` instances: Home, About, Projects, Certificates, Contact.
- **Mobile:** height 64, padding 0 × 20; wordmark left; `Icon Button / Menu` (44 × 44 touch area, 24 px icon) right. Links hidden.
- Fill `surface/page`. Scrolled = true adds 1 px `border/subtle` bottom stroke (mark it sticky: in the parent frame, set "Position: Sticky", or "Fix position when scrolling" in older Figma).

### 2.4 `Mobile Menu` (overlay)
- Frame 390 × 844, fill `surface/alt`. Vertical AL, padding 20, gap 40.
- Top row: wordmark + `Icon Button / Close` (44 × 44).
- Links: vertical AL gap 24, Fraunces 500 32 px, `text/primary`; active item has a Dusty Rose underline.
- Bottom: Primary button "Contact Me", fill container.

### 2.5 `Tag` (skill pill / tech tag)
- Horizontal AL, padding 6 × 12, hug, radius `pill`, `Label/Tag`.
- `Style` = Light (fill `surface/page`, text `text/secondary`, 1 px `border/subtle` stroke; use on Milk) / On card (fill `surface/page`, text `text/primary`; use on Oat cards and the Oat About section) / On dark (fill none, 1 px `text/on-dark-muted` stroke, text `text/on-dark`).
- Group tags in a **horizontal AL with Wrap on**, gap 8 × 8.

### 2.6 `Project Card`
- Vertical AL, padding 0 (image bleeds), gap 0, width fill, radius `lg`, fill `surface/card`, clip content.
- **Image slot:** 16:10 (384 × 240 desktop, 350 × 219 mobile), fill `surface/page` with a centered image icon. Swap in a real screenshot later (keep it as a rectangle with an image fill).
- **Body:** vertical AL, padding 24, gap 16:
  1. Title `Desktop/H3`, `text/primary`
  2. Description `Body/Small`, `text/primary`, 2–3 lines
  3. Tags row: wrap AL with 3–4 `Tag` (Style = On card)
  4. Links row: horizontal AL gap 24 — `Button` Link "Live site ↗", `Button` Link "Repository ↗"
- **Properties:** `State` = Default / Hover (Hover: `Shadow/Card` + move up 4 px in prototype), text props for title/description, boolean `Show live link`.

### 2.7 `Skill Tile`
- Horizontal AL, padding 20, gap 16, fill `surface/page`, 1 px `border/subtle` stroke, radius `md`, fill container.
- 40 × 40 icon box (fill `surface/alt`, radius 8, 20 px icon in `text/secondary`) + vertical AL gap 4: skill name (Inter 600 16, `text/primary`) and a one-line note (`Body/Small`, `text/secondary`), placeholder "[How you use it]".

### 2.8 `Education Card`
- Horizontal AL, padding 24, gap 16, fill `surface/card-on-alt`, radius `md`.
- Icon (graduation cap, `text/primary`) + text stack: "Bachelor of Science in Information Technology" (Inter 600 16), "Caraga State University · [Year]–Present" (`Body/Small`, `text/primary`, because the card sits in the Oat About section).

### 2.9 `Contact Item`
- Horizontal AL, gap 16, center aligned, min height 48 (touch target).
- 44 × 44 circle (1 px `text/on-dark-muted` stroke) with a 20 px `text/on-dark-accent` (Dusty Rose) icon + vertical stack: label (`Label/Eyebrow`, `text/on-dark-muted`) and value (Inter 500 18, `text/on-dark`, Dusty Rose underline).
- Instances: Email → jerlynmakiling0518@gmail.com · GitHub → github.com/jerlynmaki. **No phone number on the site** (privacy); it appears only in the technical documentation.

### 2.10 `Form Field`
- Vertical AL, gap 8, fill container.
- Label `Label/Field` `text/primary` + input box + helper/error text row.
- Input box: horizontal AL, padding 12 × 16, height 48 (Textarea: 160), fill `surface/page`, 1 px `border/strong`, radius `sm`. Placeholder text `Body/Regular` `text/secondary`.
- **Properties:** `Type` = Input / Textarea · `State` = Default / Focus / Filled / Error · text props for label and placeholder.
  - Focus: 2 px `border/strong` + 3 px `focus/ring` outer stroke.
  - Error: 2 px `text/primary` stroke + helper row shows a warning icon and "Please enter a valid email." in `text/primary`. The palette has no red, so the error is shown with the icon and the message, not by color alone.

### 2.11 `Footer`
- `Breakpoint` = Desktop / Mobile. Fill `surface/dark`, 1 px top stroke `surface/dark-card` (Cocoa Taupe) to separate from Contact.
- Desktop: horizontal AL, padding 40 × 120, space-between, center aligned.
  - Left: wordmark (Milk) + "© 2026 Jerlyn Makiling" `Body/Small` `text/on-dark-muted`.
  - Middle: horizontal AL gap 24 — Link (on dark) "Figma design ↗" → https://www.figma.com/design/sbx2kI6fkRWnzH36CZer9V, "Source code ↗" → `[REPO_URL]`.
  - Right: Link (on dark) "Back to top ↑".
- Mobile: vertical AL, padding 40 × 20, gap 24, left aligned, same three groups stacked.

### 2.12 `Certificate Card`
- Vertical AL, width 282 (desktop) / fill (mobile), fill `surface/card-on-alt` (Milk, because it sits on the Oat Certificates section), radius `md`, clip content.
- **Image slot:** fill width, 160 high, fill `surface/alt`, centered 32 px award icon. Replace it with the certificate image.
- **Body:** vertical AL, padding 20, gap 8: title (`Label/Strong`, `text/primary`), issuer and date (`Body/Small`, `text/secondary`), then a `Button` Link "View certificate ↗" (8 px top padding).
- **Properties:** text props `Title`, `Issuer`, `Date`; boolean `Show link`.
- Note: the plugin set issuer and date to `text/secondary` (Taupe), but the card is Milk, so the 5.31:1 Taupe-on-Milk rule holds. Keep it Espresso if the card is ever placed directly on Oat.

### 2.13 Icons
Use one icon set only (Lucide, from the plugin), 24 px, 1.5 px stroke. Needed: menu, x, arrow-up-right, arrow-up, mail, github, graduation-cap, code, database, terminal, braces, layout, image, alert-circle, award.

---

## 3. Frame layout, section by section

Page **"Desktop 1440"**: one frame `Desktop — Portfolio` (width 1440, vertical AL, gap 0, hug height). Children are section frames, each fill-width, vertical AL, horizontal padding 120, grid `Grid/Desktop 12`.
Page **"Mobile 390"**: same, frame `Mobile — Portfolio` (width 390, padding 20, grid `Grid/Mobile 4`), plus a separate `Mobile — Menu open` frame.

Name section frames exactly: `Section/Home`, `Section/About`, `Section/Projects`, `Section/Certificates`, `Section/Contact`, `Footer`. Matching names make export and later coding easier.

### 3.1 Home / Hero — `surface/page`

**Desktop (≈ 840 high including navbar)**
- `Navbar` (Desktop) at top, sticky.
- Hero row: horizontal AL, gap 24, padding 96 top / 120 bottom, center aligned vertically.
  - **Text column (7 cols, 690 w):** vertical AL, gap 24
    - `Label/Eyebrow` (`text/secondary`): "BSIT STUDENT & FULL-STACK DEVELOPER"
    - `Desktop/Display`: "Jerlyn Makiling"
    - `Desktop/Body Large` (`text/secondary`), max 560 w: "Full-stack IT student — Python, SQL, C, JavaScript, and UI/UX."
    - `Body/Regular` (`text/primary`), max 560 w, the intro: "Hi, I'm Jerlyn Makiling. I'm a BSIT student at Caraga State University and a full-stack developer who enjoys turning ideas into clean, functional interfaces. I work with Python, SQL, C, JavaScript, and UI/UX design — from database logic to the final pixel."
    - CTA row (16 px gap, 16 px extra top spacing): `Button` Primary "View Projects" → #projects · `Button` Secondary "Contact Me" → #contact
  - **Photo column (5 cols, 486 w):** arch-shaped photo placeholder 486 × 560 (top-left/top-right radius 243, bottom radius 24), fill `surface/card`, centered user icon and text "Profile photo". Behind it, a 160 px `accent/default` circle at 40% opacity, absolutely positioned bottom-left, overlapping by 40 px (decorative).

**Mobile**
- `Navbar` (Mobile).
- Vertical AL, gap 24, padding 32 top / 72 bottom.
  - Arch photo 240 × 280 (top radius 120), left aligned.
  - Eyebrow, `Mobile/Display` name, `Mobile/Body Large` tagline, `Body/Regular` intro.
  - CTA stack: vertical AL gap 12, both buttons **Fill container**, Primary first.

### 3.2 About — `surface/alt`

**Desktop**
- Horizontal AL, gap 126 (one column + two gutters), padding 120 vertical.
  - **Left (5 cols, 486 w):** vertical AL gap 16 — Eyebrow "ABOUT", `Desktop/H2` "From database logic to the final pixel."
  - **Right (6 cols, 588 w):** vertical AL gap 40
    1. About paragraph (`Desktop/Body Large`, `text/primary`): "[2–3 sentences in your own words — what got you into IT, what you like building, what you are looking for next (e.g. OJT).]" The fixed intro text lives in the Home hero, so it is not repeated here.
    2. Skill groups: vertical AL gap 24. Each group = `Label/Eyebrow` heading + wrapping tag row (`Tag` On card, because this section is Blush Oat):
       - **Languages:** Python · SQL · C · JavaScript
       - **Focus areas:** Full-stack development · UI/UX design
    3. `Education Card`.
- Optional: a 1 px `border/subtle` divider line above the right column.

**Mobile**
- Vertical AL gap 32, padding 72 vertical: eyebrow + `Mobile/H2`, about paragraph (`Mobile/Body Large`), skill groups, Education Card (fill).

### 3.3 Projects / Skills — `surface/page`

**Desktop**
- Vertical AL gap 48, padding 120 vertical.
  1. **Header row:** horizontal AL, space-between, bottom aligned. Left: Eyebrow "PROJECTS" + `Desktop/H2` "Selected Work" (title case, changed by hand from the plugin's "Selected work"). Right: `Button` Link "More on GitHub ↗" → github.com/jerlynmaki.
  2. **Card grid:** horizontal AL gap 24, three `Project Card` instances at 384 w each (fill container). Real projects (titles and links confirmed by Jerlyn; descriptions and tags still placeholders):
     - **Color Identifier**: live https://color-identifier-cv.onrender.com · repo https://github.com/jerlynmaki/color-identifier-cv. "[One or two sentences: what it does and who it's for.]" Tags: [tags]
     - **CampusCupid**: live https://campuscupid-9trx.onrender.com/ · repo https://github.com/Caeilanlightwood77/it109_ckem1/tree/ckem1-campuscupid. "[Description]" Tags: [tags]
     - **Baklay Butuan**: live https://baklay-butuan-apagari.vercel.app/ · repo https://github.com/zymmaki/baklay-butuan. "[Description]" Tags: [tags]
  3. **Skills block** (gap 96 above it, so use a spacer or put it in its own frame with 96 top padding):
     - `Desktop/H3` "Skills" + `Body/Regular` one-liner in `text/secondary`.
     - Grid of 6 `Skill Tile`s: 3 columns × 2 rows, 384 w each, gap 24 (horizontal AL with wrap, or two rows).
     - Tiles: Full-stack development · Python · SQL · C · JavaScript · UI/UX design. Each note reads "[How you use it]" until you fill it in.

**Mobile**
- Vertical AL gap 32, padding 72 vertical.
- Header stacks: eyebrow, `Mobile/H2`, then the GitHub link under it.
- Cards: one column, each 350 w (fill), gap 24.
- Skills: 2-column wrap grid (each tile ≈ 167 w, gap 16) **or** a single column if the notes wrap badly. Single column is the safer default.

### 3.4 Certificates — `surface/alt` (added with the plugin's "Add Certificates section")

Sits between Projects/Skills and Contact, so the backgrounds alternate Milk → Oat → Milk → **Oat** → Espresso.

**Desktop**
- Vertical AL gap 48, padding 120 vertical.
  1. Header: vertical AL gap 16. Eyebrow "CERTIFICATES" (`text/primary`, because the section is Oat) + `Desktop/H2` "Certificates".
  2. Certificate grid: horizontal AL gap 24, four `Certificate Card` instances (fill, equal height).
     | # | Title | Issuer | Year | Certificate link |
     |---|---|---|---|---|
     | 1 | Introduction to CSS | SoloLearn | 2026 | https://www.sololearn.com/certificates/CC-WCQPTU3O |
     | 2 | Introduction to HTML | SoloLearn | 2026 | https://www.sololearn.com/certificates/CC-LNVDN7RO |
     | 3 | Introduction to JavaScript | SoloLearn | 2026 | https://www.sololearn.com/certificates/CC-QKLQBL4A |
     | 4 | Introduction to Data Science | Cisco Networking Academy | 2025 | https://www.netacad.com/certificates/?issuanceId=b92ca6c6-e58c-4feb-b4ec-d0cf94e2e32d |

     Each card shows the certificate image and links "View certificate ↗" to its link.

**Mobile**
- Vertical AL gap 32, padding 72 vertical; the cards stack in one column, gap 16, fill width.

### 3.5 Contact — `surface/dark` (the one dark section)

**Desktop**
- Horizontal AL, gap 126, padding 120 vertical, top aligned.
  - **Left (5 cols, 486 w):** vertical AL gap 24
    - Eyebrow (`text/on-dark-muted`) "CONTACT"
    - `Desktop/H2` (`text/on-dark`) "Let's build something together."
    - `Body/Regular` (`text/on-dark-muted`): "Have a project, an internship opening, or a question? Send a message or reach me directly."
    - Contact list: vertical AL gap 16 — `Contact Item` × 2 (Email, GitHub).
  - **Right (6 cols, 588 w):** form card, vertical AL, padding 40, gap 20, fill `surface/page`, radius `lg`.
    - `Desktop/H3` "Send a message"
    - `Form Field` Input "Name" (placeholder "Your name")
    - `Form Field` Input "Email" (placeholder "you@example.com")
    - `Form Field` Textarea "Message" (placeholder "What would you like to talk about?")
    - `Button` Primary "Send Message", fill container.

**Mobile**
- Vertical AL gap 40, padding 72 vertical: heading block → contact list → form card (padding 24, fill).

### 3.6 Footer
- `Footer` instance (Desktop / Mobile variant) directly after Contact. The Figma link is https://www.figma.com/design/sbx2kI6fkRWnzH36CZer9V; keep `[REPO_URL]` as visible placeholder text until it is filled in.

---

## 4. Responsive behavior

| Element | Desktop ≥ 1024 | Tablet 768–1023 (not drawn; for coding) | Mobile < 768 |
|---|---|---|---|
| Navbar | Wordmark + 5 inline links | Same as desktop, side padding 40 | Wordmark + hamburger; links move into full-screen `Mobile Menu` |
| Hero | Text left, arch photo right | Same 2 columns, photo shrinks to ~40% | Stacked: photo → text → full-width buttons |
| About | 2 columns (title / content) | Stacked, title on top | Stacked |
| Project cards | 3 across | 2 across (third wraps) | 1 across |
| Skill tiles | 3 × 2 | 2 × 3 | 1 column (or 2 if short) |
| Certificate cards | 4 across | 2 × 2 | 1 column |
| Contact | Info left, form right | Stacked: info, then form | Stacked |
| Footer | One row, space-between | One row | Stacked, left aligned |
| Type | Desktop text styles | Desktop H2 drops to 40 | Mobile text styles |
| Side margin | 120 (content max 1200) | 40 | 20 |

Nothing important is hidden on mobile. Only the nav links collapse, and they stay reachable through the menu. Minimum touch target on mobile: **44 × 44**.

---

## 5. Accessibility checklist for the design

- Every text/background pair comes from the contrast table in 1.2.
- No Dusty Rose text on light backgrounds. Links are underlined, not marked by color alone.
- Visible focus state on every interactive component (button, nav link, field, contact item).
- Form fields have visible labels, not placeholders only. Errors use icon + text.
- Heading order: one Display (name) per page, then H2 per section, H3 inside.
- Plan alt text now: note it in each image layer's description, e.g. "Portrait of Jerlyn Makiling", "Screenshot of [project] home page".

---

## 6. Build checklist (Figma)

1. Create a new Design file named **"Jerlyn Makiling — Portfolio"**. Add pages: `Cover`, `Foundations`, `Components`, `Desktop 1440`, `Mobile 390`.
2. Install fonts **Fraunces** and **Inter**: they're available in Figma by default (Google Fonts). For the desktop app, check they appear in the font picker.
3. **Variables → Palette collection:** add the 6 hex colors from 1.1 exactly.
4. **Variables → Tokens collection:** add the semantic colors from 1.3, each aliased to a Palette variable. Hide Palette from publishing.
5. **Variables → Spacing / Radius collections:** add the number values from 1.5. Scope spacing to "Gap" and "Padding", radius to "Corner radius".
6. **Text styles:** create every style in 1.4 with the exact names (`Desktop/…`, `Mobile/…`, `Body/…`, `Label/…`).
7. **Effect style** `Shadow/Card` and **grid styles** `Grid/Desktop 12`, `Grid/Mobile 4`.
8. On `Foundations`, lay out swatches, the contrast table and a type specimen. This is a clean source for documentation Table 3.
9. On `Components`, build in order: icons → `Button` → `Nav Link` → `Navbar` → `Mobile Menu` → `Tag` → `Skill Tile` → `Education Card` → `Project Card` → `Contact Item` → `Form Field` → `Footer`. Use component properties (variant, boolean, text, instance swap) as listed in section 2.
10. Check each component: resize it and confirm Auto Layout hugs/fills correctly and no color is a raw hex (all bound to variables).
11. On `Desktop 1440`, build `Desktop — Portfolio` with the four section frames + footer (section 3), using instances only.
12. On `Mobile 390`, build `Mobile — Portfolio` + `Mobile — Menu open`.
13. Fill in the real content you have; keep `[placeholders]` for project titles, years, Figma link and repo URL.
14. Optional prototype: nav links "Scroll to" each section; hamburger "Open overlay" → `Mobile Menu`; close → "Close overlay".
15. Export `Desktop — Portfolio` and `Mobile — Portfolio` as PNG at 1× for documentation **Figure 2** (desktop and mobile side by side).
16. **Share → Anyone with the link → can view**. Copy the link. Done: https://www.figma.com/design/sbx2kI6fkRWnzH36CZer9V

---

## 7. What was actually built (step 4)

- Built with the Portfolio Builder plugin (`Build portfolio design`), then `Add Certificates section`.
- Hand edits after the plugin:
  1. Projects section H2 kept as the plugin's heading, in title case: "Selected Work" (desktop and mobile).
  2. All four certificate cards filled in with Jerlyn's certificates (images, titles, issuers, years; see 3.4).
  3. Footer: the middle group ("Figma design ↗", "Source code ↗" and the line under them) was removed from the Figma footer on both frames. It now shows the wordmark, © line and "Back to top ↑" only.
- Palette, tokens, text styles, spacing and grids were left as the plugin created them from section 1 (no hand changes reported). Still to check by hand: every color in the file is one of the 5 palette hex values.
