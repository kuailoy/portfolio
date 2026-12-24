# Portfolio design spec

> Local Markdown copy of the E-Ink Portfolio design system, used as the implementation spec.
> Source: <https://claude.ai/artifact/3zhmypARw2kcg4PZmcr5Mz> (first version 2026-11-24, exported 2026-12-17).
> This is a snapshot: it does not update when the online version changes.
>
> **Local notes (implementation deviations; these take precedence)**
> - **v1 navigation**: Projects · About + ThemeToggle only. No Résumé; Build log is likely dropped. No LiveStatus in v1.
> - **Page grid and spacing** (tuned against jurouxinol.space for a calmer page; replaces the §5 `.layout` CSS): from 1024px the page is an even grid of 3 columns, 4 from 1280px, with a `space-6` gutter. The sidebar takes one column and the project grid the rest, so the sidebar lines up with the card columns and the project grid is 2 columns at 1024px and 3 near `layout-max`. Side padding `space-6`, `space-8` from 1024px; top padding `space-8`, `space-12` from 1024px; bottom `space-16`. Below 1024px the sidebar and grid are `space-12` apart.
> - **Scrolling** (home, from 1024px): the page is one viewport tall and doesn't scroll. The header and sidebar stay put and only the project column scrolls, clipped `space-12` under the header. The sidebar scrolls by itself only when the window is too short for it. Below 1024px the whole page scrolls as usual. This replaces "sticky sidebar" in §5. The scroll areas use a thin scrollbar (`scrollbar-quiet` in globals.css): thumb in `line`, darker on hover, no track; the project column reaches into the page's right padding so the scrollbar sits at the page edge.
> - **No FilterBar** (owner's decision, step 3): with six personal projects and tags on every card, filters add little. The grid starts at the top of the right column, level with the headline, and the frontmatter has no `category`. The FilterBar section in §11 and the filter rows in §2, §9 are kept for when there are enough projects to need it.
> - **Detail page** (step 4): a centred column (`max-w-3xl`) on `bg-page`, with "← All projects" above the hero. The hero is the card picture, 4:3, contained on `card`. Above the title, the product name in `meta` mono uppercase; under the SpecTable, the full stack as Tags. The title is the story title.
> - **SpecTable for software projects**: hardware rows don't apply, so these use Front-end · Back-end · Data · Storage / AI / Cloud · Duration · Role, in that order. Team projects say so in Role, with my part.
> - **TopNav**: no hairline; whitespace separates the header. Padding `space-4` vertical below 768px, `space-6` above; side padding matches the page.
> - **Type scale**: `display` 44 / 50 (-0.03em), `display-sm` 36 / 42 (-0.025em), `card-title` 18 / 24 (at 22px most story titles ran to three lines in a 286px card), `body-lg` 17 / 29, `body` 16 / 27. The table in §4 shows the original values.
> - **Contact icons**: the sidebar contact links (Email · GitHub ↗ · LinkedIn ↗) show an icon before the label: Simple Icons brand logos for GitHub and LinkedIn (as on the old site) and a Material envelope for Email, from `react-icons` pinned to 5.5.0. Icons are 16px, `currentColor`, so they take the `accent-text` link colour. Everywhere else the no-icon rule below still holds.
> - **Typing line** under the headline (see `docs/redesign-plan.md`, step 9) is `body-lg` in `ink-2`, small enough that the longest role fits on one line in the narrowest sidebar.

## Contents

1. [Overview](#1-overview)
2. [Design tokens](#2-design-tokens)
3. [Colour rules](#3-colour-rules)
4. [Typography](#4-typography)
5. [Layout](#5-layout)
6. [Content](#6-content)
7. [Imagery](#7-imagery)
8. [Motion](#8-motion)
9. [States and accessibility](#9-states-and-accessibility)
10. [Iconography](#10-iconography)
11. [Components](#11-components)
12. [v1 scope](#12-v1-scope)

---

## 1. Overview

A project-first IoT portfolio: quiet, precise, with an engineering feel. A visitor should see projects within 3 seconds and know within 10 that this person builds hardware **and** the web.

The e-ink identity comes from details — dithered images, a refresh-flash transition, mono tags — never from a loud background colour.

**Readers:** Finnish recruiters and technical interviewers (internship and full-time), plus teachers and classmates.

**The question every page answers:** can this person connect sensors, firmware, cloud and front-end into one working system?

---

## 2. Design tokens

Components use these tokens only; no hard-coded colours, spaces, radii or durations. The theme is set with `data-theme` on `<html>`.

```css
:root {
  /* Brand palette: use through --accent, not directly
     (exceptions: theme-toggle swatches and the cover) */
  --slate: #4a6178;
  --copper: #b4692f;
  --violet: #d2bceb;

  /* Fonts */
  --font-sans: "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace;

  /* Spacing (4px base) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;

  /* Radius */
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-full: 999px;

  /* Motion */
  --dur-refresh: 100ms;
  --dur-fast: 150ms;
  --dur-base: 200ms;
  --dur-slow: 300ms;
  --ease-out: ease-out;

  /* Layout */
  --layout-max: 1440px;
}

/* White: default, v1 */
:root,
[data-theme="white"] {
  --bg-home: #ffffff;
  --bg-page: #fafaf9;
  --card: #f2f2f0;
  --card-hover: #eaeae7;
  --ink: #1a1a1a;
  --ink-2: #5c5a55;
  --line: #e2e0dc;
  --accent: var(--slate);
  --accent-text: var(--slate);
  --on-accent: #ffffff;
  --spotlight: rgba(255, 255, 255, 0.7);
}

/* Paper: v1 */
[data-theme="paper"] {
  --bg-home: #f4f1ea;
  --bg-page: #f4f1ea;
  --card: #eae6dc;
  --card-hover: #e2ddd0;
  --ink: #1a1a1a;
  --ink-2: #5c5a55;
  --line: #d6d1c4;
  --accent: var(--copper);
  --accent-text: #8d5225;
  --on-accent: #ffffff;
  --spotlight: rgba(255, 255, 255, 0.5);
}

/* Dark: reserved, do not ship in v1 */
[data-theme="dark"] {
  --bg-home: #161618;
  --bg-page: #161618;
  --card: #222225;
  --card-hover: #2a2a2e;
  --ink: #eceae6;
  --ink-2: #a09da3;
  --line: #333338;
  --accent: var(--violet);
  --accent-text: var(--violet);
  --on-accent: #161618;
  --spotlight: rgba(255, 255, 255, 0.06);
}
```

### Colour usage

| Token | Usage |
| --- | --- |
| `bg-home` | Home page ground (sidebar + project grid) |
| `bg-page` | Project detail page ground |
| `card` | Project card fill, system-diagram nodes |
| `card-hover` | Card on hover and keyboard focus; selected segment of the theme toggle |
| `ink` | Headlines, card titles, nav name, spec values |
| `ink-2` | Body copy, bio, tags, spec labels, inactive nav and filters, diagram connectors |
| `line` | Hairlines: nav rule, spec-table dividers, tag and toggle borders. Decorative only |
| `accent` | Marks, not words: live-status dot, active-filter underline, diagram packets |
| `accent-text` | Accent as text: links, active filter label, focus rings |
| `on-accent` | Text on an accent fill |
| `spotlight` | Centre colour of the cursor-following radial spotlight on cards (transparent at 70%) |

### Spacing usage

| Token | Value | Usage |
| --- | --- | --- |
| `space-1` | 4px | Tag side padding, icon-to-label gaps |
| `space-2` | 8px | Gap between tags; toggle segment padding |
| `space-3` | 12px | Card inner padding; gap between media, title and tags |
| `space-4` | 16px | Filter gaps, diagram node padding, pager padding |
| `space-6` | 24px | Grid gutter, nav side padding, sidebar block gaps |
| `space-8` | 32px | Between detail-page subsections |
| `space-12` | 48px | Between sidebar and grid columns; sticky top offset |
| `space-16` | 64px | Between detail-page sections; page top padding on desktop |

### Radius usage

| Token | Value | Usage |
| --- | --- | --- |
| `radius-xs` | 2px | Tags, hover mini-specs, toggle segments: crisp, like e-ink pixels |
| `radius-sm` | 4px | Theme-toggle track |
| `radius-md` | 8px | Thumbnail inside a card, diagram nodes |
| `radius-lg` | 12px | Project cards and pager links |
| `radius-full` | 999px | Live-status dot only |

### Duration usage

| Token | Value | Usage |
| --- | --- | --- |
| `dur-refresh` | 100ms | E-ink refresh flash on theme switch and page change |
| `dur-fast` | 150ms | Colour changes on nav links, filters, toggle |
| `dur-base` | 200ms | Card lift, card fill, spotlight fade, mini-spec reveal |
| `dur-slow` | 300ms | Dither → original crossfade; card → detail hero transition |

### Breakpoints

CSS media queries cannot read custom properties, so these numbers are repeated in the queries. Change both together.

| Name | Value | Meaning |
| --- | --- | --- |
| `bp-md` | 768px | Below: single column, sidebar collapses to the top, `display-sm` headline |
| `bp-lg` | 1024px | At and above: sticky sidebar (≈ 1/3) + project grid (≈ 2/3) |
| `layout-max` | 1440px | Max content width |

---

## 3. Colour rules

- **Three themes, one accent each.** White (default, v1) uses `slate`: calm and formal. Paper (v1) uses `copper`: warm. Dark is designed but **reserved**, using `violet`. Ship White and Paper only.
- **Grounds:** home page on `bg-home`, detail pages on `bg-page`. In White these differ (pure white vs a neutral off-white, so long pages feel calmer); in Paper and Dark they match.
- **Cards:** `card`, hover and focus `card-hover`. Never a shadow, never a border. In Dark, hover gets lighter instead of darker.
- **Text:** `ink` for headlines, titles and values; `ink-2` for everything secondary. Both pass 5:1 or better on every ground in every theme.
- **Accent is rare.** `accent` for marks, `accent-text` for words and focus rings. Nothing else gets the accent: no accent headings, buttons or backgrounds.
- **Paper copper caveat:** `#b4692f` is 3.7:1 on the paper page and 3.4:1 on paper cards. That is fine for marks but too low for small text, which is why `accent-text` in Paper is the darker `#8d5225`. White text on a copper fill is 4.2:1: only for text 24px+ or bold 19px+.
- **Lines** (`line`) are decorative; never let one be the only thing that carries meaning. Diagram connectors use `ink-2`.

---

## 4. Typography

**IBM Plex Sans** for headings and text, **IBM Plex Mono** for tags, dates, data and specs. Load from Google Fonts: sans 400/500/600, mono 400/500.

| Style | Family | Size / line | Weight | Letter spacing | Usage |
| --- | --- | --- | --- | --- | --- |
| `display` | sans | 52 / 56 | 500 | -0.025em | Sidebar headline, once per site |
| `display-sm` | sans | 40 / 44 | 500 | -0.02em | Sidebar headline below 768px; project title on detail pages |
| `heading` | sans | 28 / 34 | 500 | -0.01em | Section headings on detail pages |
| `card-title` | sans | 22 / 28 | 500 | -0.01em | Story title on cards and the prev/next pager |
| `body-lg` | sans | 17 / 28 | 400 | – | Long-form copy on detail pages; one-line result under a project title |
| `body` | sans | 16 / 26 | 400 | – | Sidebar bio and default paragraph text |
| `small` | sans | 14 / 22 | 400 | – | Live-status sentence, figure captions |
| `ui` | sans | 14 / 20 | 500 | – | Nav links, filters, contact links, diagram node labels |
| `meta` | mono | 13 / 20 | 400 | – | Spec labels (uppercase, +0.04em), dates, live data values |
| `tag` | mono | 12 / 16 | 500 | 0.01em | Tech tags, mini-specs, theme toggle, filter counts, protocol labels |

- Weights: 500 for display, headings, titles and UI; 400 for reading text; 600 only for the nav name.
- Mono numbers use `font-variant-numeric: tabular-nums` so live values don't jitter.

---

## 5. Layout

### Home page

```text
┌──────────────────────────────────────────────────────────────┐
│ Name            Projects · Build log · About · Résumé ↗  [W|P]│  TopNav
├───────────────────┬──────────────────────────────────────────┤
│ Headline          │ All · Hardware · Software · Coursework   │  FilterBar
│ Bio               │ ┌────────────────┐ ┌────────────────┐    │
│ Email · GitHub ·  │ │ ProjectCard    │ │ ProjectCard    │    │
│ LinkedIn ↗        │ └────────────────┘ └────────────────┘    │
│ ───────────────   │ ┌────────────────┐ ┌────────────────┐    │
│ ● LiveStatus      │ │ ProjectCard    │ │ ProjectCard    │    │
│ (sticky, ≈ 1/3)   │ └────────────────┘ └────────────────┘    │
└───────────────────┴──────────────────────────────────────────┘
```

- **Desktop (≥ 1024px):** two columns inside `layout-max`. Left ≈ 1/3, sticky, top offset `space-12`; right ≈ 2/3, the project grid. Gap `space-12`. (Local note: an even 3/4-column page grid instead; see top.)
- **Below 1024px:** one column with the sidebar content on top. Below 768px the headline drops to `display-sm`.
- **Sidebar**, top to bottom: headline (`display`), bio (`body`, `ink-2`), Email · GitHub · LinkedIn ↗ (`ui`, `accent-text`), then `LiveStatus`.
- **Grid:** `FilterBar` above the `ProjectCard`s (local note: no FilterBar in v1). 1 column on phones, 2 on desktop, 3 near `layout-max` (local note: done with the page grid at the top, not the CSS below).
- **Order by strength:** the best two or three projects first. At least three cards must be visible above the fold on desktop.

```css
.layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
  max-width: var(--layout-max);
  margin: 0 auto;
  padding: var(--space-8) var(--space-6);
}

@media (min-width: 1024px) {
  .layout {
    grid-template-columns: minmax(320px, 1fr) 2fr;
    gap: var(--space-12);
    padding: var(--space-16) var(--space-6);
  }
  .layout-side {
    position: sticky;
    top: var(--space-12);
    align-self: start;
  }
}

.grid-projects {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
  gap: var(--space-6);
}
```

### Project detail page

On `bg-page`, one MDX template, always in this order:

1. Hero: the video or photo that grew from the card
2. Title (`display-sm`) + one-line result (`body-lg`, `ink-2`)
3. `SpecTable`
4. Problem
5. `SystemFlow`
6. Hardware: schematic, PCB/wiring photo, rotatable enclosure GLB
7. Firmware & software: key decisions, one or two snippets
8. Results
9. What went wrong
10. Links: GitHub · Demo · Report
11. `ProjectPager`

Section headings use `heading`; sections sit `space-16` apart.

---

## 6. Content

- **English, first person, sentence case.** No title case, no exclamation marks, no emoji.
- **Card titles are stories, not product names:** one or two lines about the problem, in the maker's voice.
  - "My desk needed a dashboard that never needs charging." (E-Ink desk display)
  - "Farmers shouldn't have to guess when to water." (Smart irrigation, ESTIA internship)
  - "My old Kindle now tells me when electricity is cheap." (Kindle spot-price lock screen)
- **The project's name lives in the image alt text and the detail page**, not above the card title.
- **Exactly three tags per card**, written as hardware/protocol/tool names: `[ESP32-S3]` `[MQTT]` `[OpenSCAD]`. Never adjectives (`[Fast]`) or soft skills.
- **Numbers carry proof.** Detail pages lead with a one-line measured result ("7.5-inch e-ink, refreshes every 15 minutes, runs X weeks per charge"; X is still to be measured). Set times, temperatures, specs and dates in mono.
- **Headline:** one sentence, under ten words: "Building small devices that talk to the web."
- **Bio:** two or three plain lines: "IoT student at Savonia. Four to five years of front-end. Based in Kuopio."
- **Admit what broke.** Every detail page has a "What went wrong" section; write it plainly, problem → fix.

---

## 7. Imagery

- **Real objects are the hero.** Photograph each device on plain white paper or grey cloth in natural light. No stock, no 3D renders on the home page.
- **Dither by default.** Every card image ships as a 1-bit Floyd–Steinberg dithered version, generated at build time with sharp and shown with `image-rendering: pixelated`. Hover, focus or opening the detail page reveals the original (`dur-slow` crossfade).
- **Thumbnails can move:** a 3–6 s muted loop (screen refreshing, data curve drawing, model rotating), WebM/MP4 under 800 KB, with the dithered frame as `poster`. Plays only while in the viewport.
- **3D:** enclosure GLB via `<model-viewer>`, under 2 MB, lazy-loaded, on detail pages only.

---

## 8. Motion

- Motion lives in three places: card thumbnails, card hover, page change. Everything else is still. Two exceptions, both on detail pages only: the `SystemFlow` packets and the 3D model.
- Animation answers a user action; on the home page the thumbnail loop is the only autoplay.
- `dur-fast` / `dur-base` / `dur-slow`, always `ease-out`. No bounce.
- **Card hover:** lift 2px, fill → `card-hover`, a faint `spotlight` follows the cursor, a mini-spec chip (power / protocol) fades into the media's top-right corner.
- **Card → detail:** the thumbnail grows into the detail hero (View Transitions API, or Motion `layoutId`).
- **Page change and theme switch:** one e-ink refresh, a hard `ink` frame then a `bg-home` frame over `dur-refresh`. The content or theme swaps at the dark frame.
- Nothing may delay content or block navigation.
- `prefers-reduced-motion: reduce`: videos become static posters, no flash, no lift, no moving packets.
- *(Local note, owner decision, step 5.)* The About page gets a third exception, kept quiet: on load, the blocks under the opening line fade in and rise 4px one after another (`dur-slow`, `--stagger` 60ms apart; the opening line itself shows at once). In "How I work", each row's hairline draws left to right and its text fades in as the row enters the viewport (CSS scroll-driven animation, no JS; still in browsers without it). Screen only, and off under reduced motion. Numbers 01–05 turn `accent-text` on row hover.

```css
.eink-refresh {
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  pointer-events: none;
  background: var(--ink);
  animation: eink-refresh var(--dur-refresh) steps(1, end) forwards;
}

@keyframes eink-refresh {
  0%   { background: var(--ink); opacity: 1; }
  50%  { background: var(--bg-home); opacity: 1; }
  100% { background: var(--bg-home); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .eink-refresh { display: none; }
}
```

---

## 9. States and accessibility

- **Focus ring:** solid 2px `accent-text` outline, 2px offset, on every interactive element.
- **Hover never carries information alone:** mini-specs repeat on the detail page, since touch users don't see them.
- **Active filter:** `accent-text` label **plus** a 2px `accent` underline. Colour is never the only signal.
- **Offline live status:** the dot becomes hollow (`ink-2` ring) and the sentence changes to "last seen …", so status reads without colour.

---

## 10. Iconography

- No icon set (local note: except the sidebar contact links). Typographic glyphs only: `↗` external link, `←` `→` pager, `·` separators, square brackets around tags. The diagram packet is a plain 6px square.
- No logo yet: the name is set in IBM Plex Sans 600 as the text logo.

---

## 11. Components

| Component | Where |
| --- | --- |
| `TopNav`, `ThemeToggle` | Every page header |
| `Intro`, `LiveStatus` | Home sidebar |
| `FilterBar`, `ProjectCard`, `Tag` | Home project grid |
| `SpecTable`, `SystemFlow`, `ProjectPager` | Project detail page |

### TopNav

The site header: name as a text logo on the left, page links on the right, then `ThemeToggle`.

```ts
interface NavLink { label: string; href: string; external?: boolean }

interface TopNavProps {
  name: React.ReactNode;
  homeHref?: string;
  links?: NavLink[];          // Projects · Build log · About · Résumé ↗ (v1: Projects · About)
  current?: string;           // href or label of the current page
  children?: React.ReactNode; // usually <ThemeToggle>
}
```

- Links are `ui` in `ink-2`; current page and hover go to `ink`. No underline, no accent.
- A `line` hairline separates the header from the page. Min height 56px. (Local note: no hairline.)
- Below 768px the links wrap under the name; keep the list to four.
- Don't add icons, a CTA button or an accent-coloured link.

### ThemeToggle

A small segmented switch, top-right in the header.

```ts
interface ThemeToggleProps {
  value: string;                                 // current theme id
  onChange?: (id: string) => void;
  options?: Array<{ id: string; label: string }>; // default: White, Paper
  flash?: boolean;                               // default true
  label?: string;
}
```

- `onChange` sets `data-theme` on `<html>` and saves the choice to `localStorage`.
- Labels are `tag` mono; the selected segment sits on `card-hover` in `ink`, others are `ink-2`.
- Each segment has an 8px swatch of that theme's accent. It is a hint only: the label and `aria-checked` say which is on.
- Clicking plays the e-ink refresh; the theme swaps at the dark frame. Under reduced motion it swaps instantly.
- Add Dark, and follow `prefers-color-scheme: dark` when nothing is stored, only once Dark ships. Before that, check every thumbnail and dithered image on the dark ground.

### Intro

The sticky left column on the home page.

```ts
interface IntroProps {
  title: React.ReactNode;     // one sentence, under ten words
  bio?: React.ReactNode;      // two or three lines
  links?: NavLink[];          // Email · GitHub · LinkedIn ↗
  sticky?: boolean;           // default true
  children?: React.ReactNode; // usually <LiveStatus>
}
```

- Headline is `display` in `ink`, `display-sm` below 768px. It is the only large text on the home page.
- Bio is `body` in `ink-2`, capped near 38 characters a line.
- Contact links are `ui` in `accent-text`: the only accent in the sidebar besides the status dot.
- The foot sits under a `line` hairline.
- Keep it quiet: no photo, no skill bars, no buttons.

### LiveStatus

One live sentence from the desk ESP32, with a status dot.

```ts
interface LiveStatusProps {
  online?: boolean;   // default true
  time?: string;      // "10:13"
  temp?: string;      // "21.3°C"
  city?: string;      // default "Kuopio"
  activity?: string;  // default "probably soldering something"
  lastSeen?: string;  // "3h ago"
  children?: React.ReactNode; // replaces the generated sentence
}
```

- Online: "It's 10:13 in Kuopio and 21.3°C at my desk, so I'm probably soldering something." Values are mono in `ink`; the rest is `small` in `ink-2`.
- Dot: solid 8px `accent` circle online, hollow `ink-2` ring offline. It does not pulse.
- The page fetches from the API route every 60 s; the component does no fetching.

### FilterBar

Category filters above the project grid: All · Hardware · Software · Coursework.

```ts
interface FilterBarProps {
  options: Array<string | { id: string; label?: string; count?: number }>;
  value: string;
  onChange?: (id: string) => void;
  label?: string;
}
```

- Labels are `ui` in `ink-2`; hover → `ink`.
- Active = `accent-text` label **and** a 2px `accent` underline. Buttons report `aria-pressed`.
- Optional counts sit after the label in `tag` mono, `ink-2`.
- Categories come from each project's MDX frontmatter.
- Keep to four categories. No pills, no fills, no dropdown.

### ProjectCard

The home page's main object: a moving or dithered thumbnail, a story title and three tech tags.

```ts
interface ProjectCardProps {
  title: React.ReactNode;      // story title, one or two lines
  href?: string;
  tags?: string[];             // exactly three
  poster?: string;             // 1-bit dithered image, shown by default
  image?: string;              // original, revealed on hover/focus
  video?: string;              // 3–6 s muted loop, < 800 KB
  alt?: string;                // names the project and what the picture shows
  specs?: Array<{ label: string; value: string }>; // up to two, on hover
  viewTransitionName?: string; // shared with the detail hero
}
```

- Order inside the card: media (4:3, `radius-md`) → title (`card-title`, `ink`) → tags.
- Card padding `space-3`, radius `radius-lg`, no shadow, no border.
- Hover and keyboard focus: see [Motion](#8-motion). The spotlight is a 260px radial gradient at the pointer position.
- With `video`, the loop plays only while ≥ 40% visible; the `poster` shows before load and under reduced motion.
- Don't put the product name above the title, add a description paragraph or exceed three tags.

### Tag

A tech label in square brackets: `[ESP32-S3]` `[MQTT]`.

```ts
interface TagProps { children: React.ReactNode } // label only; brackets come from CSS
```

- `tag` mono, `ink-2` text, 1px `line` border, `radius-xs`, padding 2px × `space-1`.
- Three per project card; a detail page may show the full list.
- Tags are not buttons or filters: no hover state, no links.

### SpecTable

The spec sheet near the top of every detail page, laid out like a product data sheet.

```ts
interface SpecTableProps {
  rows: Array<{ label: string; value: React.ReactNode }>;
}
```

- Row order: MCU · Sensor / Display · Comms · Power · Cost · Duration · Role (solo / team). Leave out rows you can't fill; don't write "n/a".
- Labels are `meta` mono, uppercase, +0.04em, `ink-2`; values are `body` in `ink`.
- Rows are divided by `line` hairlines; no zebra fills, no card behind it.
- Values are measured facts with units ("0.2 mW sleep", "€38"), not adjectives.

### SystemFlow

The architecture strip on a detail page: sensor → MCU → gateway / cloud → front-end.

```ts
interface SystemFlowProps {
  nodes: Array<{
    label: string;
    detail?: string;
    via?: string;            // protocol on the link INTO this node, e.g. "MQTT"
  }>;
  caption?: React.ReactNode;
  animate?: boolean;         // default true; always off under reduced motion
  label?: string;
}
```

- Nodes are `card` fills with `radius-md`; label `ui` in `ink`, detail `tag` mono in `ink-2`.
- Links are 1px `ink-2` lines, with protocol labels above in `tag` mono.
- Packets are 6px `accent` squares, staggered per link.
- Below 560px of **container** width the strip turns vertical.
- Keep to 3–6 nodes. Schematics and PCB images go in the Hardware section.

### ProjectPager

Previous / next project links at the bottom of a detail page.

```ts
interface ProjectPagerProps {
  prev?: { title: React.ReactNode; href: string };
  next?: { title: React.ReactNode; href: string };
}
```

- Uses the projects' story titles, in home-grid order.
- Direction labels ("← Previous", "Next →") are `tag` mono in `ink-2`; titles are `card-title` in `ink`.
- Hover fills the link with `card`; no thumbnails, no arrow-only buttons.
- A `line` hairline sits above. Two columns on desktop, stacked below 768px.

---

## 12. v1 scope

**In v1:** White and Paper themes, home page, project detail page, all components above.

**Later:**

- Dark theme
- Build log page
- Serial-log footer: `> boot ok · 6 projects loaded · uptime 3y`
- Easter-egg terminal, opened with `~`
