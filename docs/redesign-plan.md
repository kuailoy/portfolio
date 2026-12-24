# Portfolio redesign: conflict analysis and step-by-step plan

## How to work
One step per request, on the `redesign` branch. Each step is one commit, and `npm run lint` and `npm run build` must pass before committing. The owner makes the commits; Claude leaves changes uncommitted and suggests a message.
Status: steps 4 and 5 done (pending the owner's commit). Next: step 6.

## Context
Move the existing Next.js 15 portfolio (single column, JetBrains Mono, light/dark, react-icons, TypeIt typing effect) to the E-Ink design system: sticky left column + project grid on the right (layout skeleton inspired by jurouxinol.space, not copied), White and Paper themes, MDX project detail pages. Visuals and structure follow `docs/design.md`; project content, URLs and deploy config from the old code are kept.

**Decisions**
| Topic | Decision |
| --- | --- |
| Source of truth | `docs/design.md` (renamed from `portfolio Design.md`) is the only spec. The Chinese design brief is deleted; what only it contained (success criteria, tech constraints, asset checklist) moved to `CLAUDE.md` and to the end of this plan |
| v1 projects | The 4 existing web projects + 3 IoT placeholder cards (E-Ink desk display / smart irrigation / Kindle lock screen). Placeholders must be filled before launch |
| Navigation | `Projects · About` + ThemeToggle. No résumé. Build log: leaning towards not doing it (keeping a log per project gets tedious as projects grow); decide later. Nav links live in `data/site.ts`, so adding one is a one-line change |
| About page | Yes, without a photo: opening line · contact links + © line · About me (who I am, why I build these things) · How I work (a few short working habits, linked to projects where they show) · Stack (bracket tags) · Outside work (Instagram, photos.handing.me). No company list: past employers are not named (owner decision); the background is one sentence in About me, e.g. five years of front-end work. LinkedIn holds the full history |
| LiveStatus | Not in v1; no hairline at the bottom of the sidebar |
| Email | `dinghan.work@gmail.com` |
| Contact icons | Email · GitHub · LinkedIn in the sidebar show the old site's icons before the label, in the link colour, 16px. `react-icons` stays, pinned to 5.5.0 (5.7 dropped `SiLinkedin`). LinkedIn URL is now `linkedin.com/in/ding-h-7920202b8/` |
| Spacing and type | Tuned against jurouxinol.space after step 2 (not copied): even 3/4-column page grid with the sidebar as one column, no nav hairline, smaller display headline, looser body line height. Recorded as local notes at the top of design.md |
| Language | All docs and code comments in English |
| Sidebar copy | Keep the old structure for now: headline "Hello there, I'm Ding." + the typing line ("I'm a <role>") under it + a plain bio (third-year IoT student; embedded and IoT platform internships; five years of front-end on DevOps, CI/CD, cloud documents and data visualisation). Replaces the design.md example headline/bio |
| Typing effect | Kept, under the headline at a smaller size (`text-body-lg`, `ink-2`), not removed. Final rhythm and implementation decided in step 9. This is a deliberate deviation from design.md §8 ("the thumbnail loop is the only autoplay") and gets a local note in design.md then |

---

## 1. Conflicts and gaps

### 1a. Spec vs old code
| # | Old code | design.md | Resolution |
| --- | --- | --- | --- |
| 1 | `next-themes` with `attribute="class"`, light/dark, `defaultTheme="system"` | `data-theme` White/Paper, no Dark in v1, no system following | Keep next-themes (built-in no-flash script + localStorage) with `attribute="data-theme"`, `themes=['white','paper']`, `enableSystem={false}` and a **new storageKey** (the old key holds `dark`, which would hit the reserved dark tokens) |
| 2 | JetBrains Mono everywhere; `globals.css` sets Arial on body; `font-jetbrains` class doesn't exist | IBM Plex Sans 400/500/600 + Plex Mono 400/500 | Load Plex via `next/font/google`; remove JetBrains and Arial |
| 3 | Hard-coded colours: `sky-600`, `gray-50`, `bg-*-100` (`bgColor`), `shadow-md`, `bg-black/20` | Tokens only; cards have no shadow or border | Replace with token classes |
| 4 | `react-icons` (added in the latest commit): social icons, sun/moon | No icon set; glyphs only `↗ ← → · []` | Remove `IconLink` and the sun/moon icons. Owner's decision after step 2: keep `react-icons` (pinned to 5.5.0) for icons before the sidebar contact labels |
| 5 | Single centred column, `max-w-5xl` | Two columns, sticky 1/3 sidebar, `layout-max` 1440 | Rebuild per design.md §5 |
| 6 | Nav `About` (#about is a dead anchor) · `Projects` anchor | TopNav: text logo + links + ThemeToggle, no underline | `Projects` (/) · `About` (/about) |
| 7 | Intro: round avatar with click-to-rotate 3D, TypeIt loop, "Hello there" | No photo in the sidebar; the card video is the only autoplay on the home page | Remove `useRotation`; avatar no longer used, delete `public/my-photo.png` (recoverable from git history). Keep the typing effect and `roles`, moved to the sidebar foot in token colours; settle it in step 9 |
| 8 | Contact: GitHub · LinkedIn · Instagram | Email · GitHub · LinkedIn ↗ | Move Instagram to About; add Email |
| 9 | Emoji in titles, description paragraph, 3–6 tech labels, View Code / Live Demo buttons on the card | Story titles, no emoji, no description on cards, exactly 3 tags, whole card links to the detail page | Name → alt text + detail title; description → detail page; full tag list → detail page; links → detail page Links section |
| 10 | Project images are screenshots with mixed ratios (E-commerce is a 600×1260 portrait) | 4:3 media, 1-bit dithered by default, original on hover | Dither at build time; portraits use `object-fit: contain` on the `card` fill |
| 11 | `ScrollToTop`, `scroll-behavior: smooth`, 0.5s body colour transition, `hover-scale*`, `hover-underline-center`, `animate-rotate-3d` | Motion only in three places, always ease-out, no bounce | Remove all |
| 12 | Footer `© 2026 Ding Han` | Home layout has no footer (serial-log footer is "Later") | Drop the home footer; move the © line to the About contact block (like Ju) |
| 13 | `tailwind.config.ts` (v1/v2 syntax, wrong content paths, ignored by v4); `tailwindcss-animate` unused | Tokens in the Tailwind theme | Delete both; tokens go in v4 `@theme` |
| 14 | Tailwind default radii `rounded-md` = 6px, `lg` = 8px | md = 8px, lg = 12px | Override in `@theme`; default 4px spacing scale already matches |
| 15 | `metadata.description` is still "Generated by create next app"; README is the scaffold template | — | Use the bio; rewrite the README |

### 1b. Gaps and contradictions in the docs
- **The two docs disagreed**: Paper link colour (brief used `accent` as link text; spec uses the darker `accent-text`), fonts (either/or vs Plex), flash duration (80–120ms vs 100ms), status-dot colour (red vs accent), a non-existent `paper-2` token → design.md wins; brief deleted.
- **Brief-only content kept**: success criteria (≥ 3 cards above the fold, a detail page per project, Lighthouse performance ≥ 90, full mobile experience); tech constraints (no framework change, CSS / View Transitions first, Motion only for layout animation, no GSAP or Three.js, `<model-viewer>` dynamically imported on detail pages only, lazy videos with a poster); per-project asset checklist (see the end of this file).
- **Column count**: the spec says "3 near `layout-max`", but its own CSS (right column ≈ 900px, `minmax(340px, 1fr)`) caps at 2 → CSS wins; noted in design.md.
- **"≥ 3 cards above the fold on desktop"**: with 2 columns of 4:3 cards at 1440×900 the second row may only show its top → measure in the browser in step 3; shrink media height or card min width if needed.
- **Detail template "always in this order"**: Hardware / SystemFlow / SpecTable rows assume hardware, which web projects can't fill → keep the order, omit empty sections (same rule as SpecTable's "leave out rows you can't fill").
- **MDX setup**: library, frontmatter fields and route unspecified → `@next/mdx` + `remark-frontmatter` / `remark-mdx-frontmatter` (plugins referenced by string name under Turbopack); home list reads frontmatter with `gray-matter`; route `/projects/[slug]`, statically generated with `generateStaticParams`.
- **Dithered images vs `next/image`**: the brief asked for `next/image`, but its resampling destroys 1-bit dithering → generate dithered images at target size and render them `unoptimized`; originals still use `next/image`.
- **When to dither**: only "build time + sharp" → `scripts/dither.mjs` runs on `predev` / `prebuild` (Vercel's `npm run build` runs it automatically), writes to `public/dithered/`, which is gitignored.
- **Page-change flash**: the App Router has no route events → a client component plays the flash when `usePathname` changes.
- **Card → detail transition**: Next 15.5 only offers `experimental.viewTransition` + React `unstable_ViewTransition` → last step, progressive enhancement; skip it if unstable, nothing else depends on it.
- **3D / `<model-viewer>`**: no GLB files in v1 → not built until the E-Ink project has one.
- **Blocking launch with placeholders**: `placeholder: true` in frontmatter; the build fails when `VERCEL_ENV === 'production'` and any placeholder remains (preview deploys unaffected).
- **About page**: not in design.md → reuse the detail-page typography (`bg-page`, `heading`, `body-lg`), no photo, How I work as short headed items, Stack as Tags.
- **TopNav links**: design.md lists Projects · Build log · About · Résumé ↗ → v1 has Projects · About only; noted in design.md.

---

## 2. Components: keep, change, delete
| File | Action | Notes |
| --- | --- | --- |
| `components/Navbar.tsx` | **Change**, rename to `TopNav.tsx` | Rewrite to design.md `TopNavProps` |
| `components/Intro.tsx` | **Change** (rewrite) | title / bio / links + typing line at the foot; no avatar |
| `components/ProjectCard.tsx` | **Change** (rewrite) | Rewrite to design.md `ProjectCardProps` |
| `components/SwitchButton.tsx` | **Delete** → `ThemeToggle.tsx` | Segmented switch with swatches |
| `components/IconLink.tsx` | **Delete** | No icons |
| `components/ScrollToTop.tsx` | **Delete** | Not in the design |
| `hooks/useRotation.ts` | **Delete** | Only used by the avatar rotation |
| `data/portfolio.ts` | **Split, then delete** | `owner` and URLs → `data/site.ts`; projects → `content/projects/*.mdx`; `roles` → `data/site.ts` |
| `app/layout.tsx`, `globals.css` | **Change** | Fonts, tokens, themes |
| `tailwind.config.ts` | **Delete** | |
| New | `Tag`, `ProjectGrid`, `ThemeToggle`, `EinkRefresh`, `SpecTable`, `SystemFlow`, `ProjectPager`, `lib/projects.ts` | `LiveStatus` not in v1 |
| Dependencies | Remove `tailwindcss-animate` (`typeit-react` may go in step 9); add `@next/mdx`, `@mdx-js/react`, `remark-frontmatter`, `remark-mdx-frontmatter`, `gray-matter`, `sharp` (dev) | Keep `next-themes` and `next@15.5.7` (the RCE fix; don't downgrade) |

**Must keep**: all text and URLs of the old projects (City Weather Dashboard was removed by the owner in step 3, with `public/project-weather.jpg`; Image Gallery was replaced by PicShare in step 4, with `public/project-imagegallery.jpg`; github.com/TetRex/Temmu, github.com/kuailoy/image-gallary + photos.handing.me, github.com/kuailoy/portfolio + www.handing.me); GitHub / LinkedIn / Instagram links; `owner = 'ding.han'`; the 4 project image paths; `package.json` `dev` / `build` / `start` / `lint` scripts (with `--turbopack`); `next.config.ts` (only experimental options may be added); `.vercel` in `.gitignore`; favicon; `metadata.title`.

---

## 3. Steps (on `redesign`, one commit each)

Baseline check for every step: `npm run lint` and `npm run build` pass, then `npm run dev` checked in the browser at 375 / 768 / 1024 / 1440 px.

0. **Docs**: create the `redesign` branch; rename the spec to `docs/design.md` and note the column-count and v1-nav deviations; add `CLAUDE.md`; move brief-only content into `CLAUDE.md` and this plan; delete the brief (it was never in git, so deleting it is permanent).
   Verify: `git show --stat` lists `CLAUDE.md`, `docs/design.md`, `docs/redesign-plan.md`; the brief is gone from `docs/`.

1. **Tokens, fonts, theme toggle**: rewrite `globals.css` with the design.md §2 variables, plus `@theme inline` mappings for colours, fonts, radii and type utilities (`@utility text-display` etc.); `layout.tsx` switches to Plex and next-themes to data-theme with a new storageKey; add `ThemeToggle` (no flash yet) and swap it in for SwitchButton in the old Navbar; delete `tailwind.config.ts` and `tailwindcss-animate`.
   Verify: toggling changes `<html data-theme>`, the choice survives a reload, no flash of the wrong theme; with the old `theme=dark` in localStorage the page still loads White; the toggle works by keyboard with correct `aria-checked`.

2. **Layout skeleton**: add `data/site.ts`; add `TopNav` (Projects only until the About page exists in step 5; current page in `ink`); rewrite `Intro` (headline "Hello there, I'm Ding." in `text-display`; the existing typing line under it in `text-heading`, `ink-2`, otherwise unchanged; the new bio; Email · GitHub ↗ · LinkedIn ↗); two-column layout per design.md §5; move `owner`, URLs and `roles` to `data/site.ts`; delete `IconLink`, `ScrollToTop`, `useRotation`, the home footer and `public/my-photo.png`. The right column temporarily keeps the old project list.
   Verify: sidebar sticky at ≥ 1024px, single column below, headline drops to display-sm below 768px; every interactive element has the 2px `accent-text` focus ring.

3. **Content model + card grid**: add `content/projects/*.mdx` for the 4 old projects (original text and URLs kept; story titles and 3 card tags drafted by Claude and marked `TODO(review)`) and 3 IoT placeholders (`placeholder: true`); add `lib/projects.ts` (reads frontmatter, enforces exactly 3 tags, sorts by `order`, throws on placeholders in production); add `Tag`, `ProjectGrid`; rewrite `ProjectCard` (static version); the card grid is 2 columns at 1024px and 3 from 1280px, with the `space-6` gutter of the page grid so it lines up with the sidebar; delete `data/portfolio.ts`; remove the temporary `--color-foreground` / `--color-muted` aliases in `globals.css` and clear Tailwind's default palette (`--color-*: initial`) so only token colours exist.
   Verify: 7 cards (6 after City Weather was removed) on the home page; a project with 4 tags fails the build; `VERCEL_ENV=production npm run build` fails because of placeholders; ≥ 3 cards visible above the fold at 1440×900.
   Done as: frontmatter read with `gray-matter` in `lib/projects.ts` (also checks order and links; duplicate `order` fails); `ProjectGrid` is server-rendered; cards have no `href` yet, so there are no dead links before step 4. `card-title` went from 22/28 to 18/24 because most story titles ran to three lines (local note in design.md). Owner changes: City Weather Dashboard removed (6 cards now); FilterBar dropped (a `FilterBar` with categories was built, then removed: few projects, all personal, tags already on the cards; it is in the working history of this step only, not in a commit) along with the `category` field; from 1024px only the project column scrolls, not the page (local note in design.md). MDX bundler config moved to step 4, where the body is first rendered and can be checked.

4. **Detail page**: set up MDX (`@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx`, `remark-frontmatter` + `remark-mdx-frontmatter` as string plugin names for Turbopack, `mdx-components.tsx`); give the home cards their `href`; `app/projects/[slug]/page.tsx` on `bg-page`, sections in design.md §5 order, empty sections omitted; add `SpecTable`, `SystemFlow` (static first, vertical below 560px container width), `ProjectPager` (home-grid order).
   Because the home project column scrolls on its own (not the window), the browser won't restore its position on Back: save and restore `main#projects` scrollTop (e.g. sessionStorage) so returning from a detail page lands where the visitor left.
   Verify: every slug is statically generated; unknown slugs return 404; prev/next order is correct; old GitHub / Demo links are in the Links section.
   Done as: MDX bodies rendered with `next-mdx-remote` (RSC) + `remark-gfm` instead of `@next/mdx`, so `next.config.ts` stays untouched; `blockJS: false` for component props, `blockDangerousJS` stays on. Content rewritten from the owner's repos (README and docs; owner's request): Desk (iot-project-2026, team of 5), Kindle spot price, Convi, PicShare (replaces Image Gallery, a template), Cat Shelter Shifts, plus Portfolio and the Flutter app (team, TetRex/Temmu; kuailoy/E-commerce-app-Project is a fork). Smart irrigation stays a placeholder. Team projects say so in the SpecTable Role row. A production build now also fails for projects without an image (Convi, PicShare need screenshots). Images copied to `public/projects/<slug>/`. SystemFlow is static (no packets yet). `ScrollMemory` keeps the home column's position in sessionStorage. Production builds are checked in a cloned copy of the repo while the owner's dev server runs (shared `.next`).

4b. **Project write-ups (later, with the owner)**: the step 4 pages are first drafts from the repos' READMEs. Go through them one project at a time with the owner: sharper story titles and results, real numbers (refresh time, battery life, usage), photos and screenshots, which "What went wrong" points to keep, and how much detail each section needs. Not a single commit; one per project is fine.

5. **About page**: `app/about/page.tsx` with the structure from Decisions, and add About to the nav. About me leads (who I am · why I build these things), then How I work (habits, each tied to a project where possible); no employer names. Drafted by Claude from the owner's notes and marked `TODO(review)`.
   Verify: About shows as current in the nav; Instagram and photos.handing.me links present; no photo on the page.
   Done as: content in `content/about.mdx` (opening line, description and Stack groups in the frontmatter; About me, How I work and What I'm looking for in the body), read by `lib/about.ts`; How I work is `<Habits>` / `<Habit>` (numbered rows); Stack reuses SpecTable with Tags; Outside work links Instagram and photos.handing.me; contact links moved into a shared `ContactLinks`. The home bio is now the short version of the About copy. Quiet motion on this page only (docs/design.md §8 local note). Site links inside MDX now use next/link. Open: the Stack list (`TODO(review)` in about.mdx).

6. **Dithered images**: `scripts/dither.mjs` (sharp → greyscale → 4:3 crop at target size → Floyd–Steinberg), hooked to `predev` / `prebuild`; cards show the dithered image by default (`image-rendering: pixelated`) and crossfade to the original on hover/focus over `dur-slow`; detail hero uses the original.
   Verify: files appear in `public/dithered/` and are gitignored; `npm run build` runs the script first; dithered pixels look crisp, not blurred.

7. **Card motion**: 2px lift + `card-hover` fill + 260px spotlight following the pointer (`--x` / `--y`) + mini-spec chip; `video` plays only while ≥ 40% visible; all of it off under `prefers-reduced-motion`.
   Verify: keyboard focus looks the same as hover; with reduced motion emulated in DevTools, no lift and no video playback.

8. **E-ink refresh flash**: `EinkRefresh` with the design.md §8 CSS; the theme swaps at the dark frame (~50ms); page changes trigger it via `usePathname`; instant swap under reduced motion.
   Verify: a Performance recording shows a ~100ms flash that doesn't block navigation; no flash under reduced motion.

9. **Sidebar typing line**: settle the typing effect's final form. Candidates: a slow typing loop (~80ms/char, ~3s hold, no blinking cursor), an e-ink style whole-word swap every ~4s, or typing once on load and then holding still. Also decide its place (under the headline, or the sidebar foot as a serial-terminal line `> frontend developer` in `text-tag`). Likely replace `typeit-react` with a small own component (smaller, easier to control, avoids TypeIt's GPL-3.0/commercial licence). Static text under `prefers-reduced-motion`; screen readers get one static sentence (animated text `aria-hidden`). Add a local note to design.md for the §8 deviation.
   The step 2 wrap issue (the bio jumped one line each cycle) is fixed: the line is now `body-lg` and the longest role fits on one line from 320px up. Keep it that way.
   Verify: the line never draws the eye more than the headline (check in both themes); reduced motion shows static text; VoiceOver reads the sentence once; the layout doesn't shift while typing.

10. **Card → detail transition (optional)**: add `experimental.viewTransition` to `next.config.ts`; wrap the card media and the detail hero in `unstable_ViewTransition`. If unstable, revert this one commit.
   Verify: in Chrome the card grows into the hero; other browsers navigate normally.

11. **Pre-launch**: rewrite the README (npm, structure, how to add a project); update `metadata.description`; push the branch, check mobile and Lighthouse (performance ≥ 90, a11y) on the Vercel preview; once the IoT assets are in and `placeholder` flags are removed, open a PR to `main`.
    Verify: Lighthouse report; production build passes.

## Owner input needed

Open items from step 4 (each is also a `TODO(review)` in its content file):
- [ ] Story titles drafted by Claude: Desk, Convi, PicShare, Cat Shelter Shifts (also the older drafts for Portfolio and the Flutter app)
- [ ] Desk, Role row: confirm "IoT Project 1 at Savonia" and my part (taken from the meeting notes)
- [ ] Desk: measure refresh time and battery life; the page says "not measured yet"
- [ ] Convi: app screenshot (production build fails without an image)
- [ ] PicShare: screenshot (production build fails without an image); which features are done; the demo https://picshare-coral.vercel.app returned 500 on 2026-12-22, so there is no Demo link
- [ ] Smart irrigation: still a placeholder (content, photos, what ESTIA allows to be published)
- [ ] Flutter E-commerce App: is Provider part of the stack (not in the fork's pubspec.yaml)? Kept last; may be removed later
- [ ] E-commerce repo: the owner's commits aren't linked to the GitHub account (another commit email?)
- [ ] Deeper rewrite of every project page: see step 4b

Earlier:
- Story titles and tags for the 4 old projects (step 3) and the About copy (step 5): Claude drafts, owner edits.
- The 3 IoT projects: photos, specs, section content; optional loop videos and GLB.

Asset checklist (from the deleted brief). Per project:
- [ ] One photo of the real object on a clean background (white paper or grey cloth, natural light)
- [ ] One 3–6 s loop video (device running or screen recording)
- [ ] System architecture sketch
- [ ] Spec data (MCU, comms, power, cost, etc.)
- [ ] Story title + 3 tags
- [ ] 2–3 "What went wrong" points

Project-specific:
- [ ] E-Ink display: enclosure GLB exported from Onshape (< 2 MB)
- [ ] Smart irrigation: dashboard screenshot or screen recording; confirm what ESTIA allows to be published
- [ ] Kindle lock screen: photo of the lock screen on the device

Other tech notes (from the brief): `<model-viewer>` (`@google/model-viewer`) is dynamically imported on detail pages only; videos lazy-load with a `poster`; when LiveStatus is built later, data flows ESP32 → Vercel API route → KV, the front-end polls every 60 s, and writes are checked with a secret key.
