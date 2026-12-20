# CLAUDE.md

Personal portfolio: Next.js 15 (App Router), React 19, Tailwind CSS v4, TypeScript.
Deployed on Vercel from `main`. Package manager: npm.

## Commands
- `npm run dev` / `npm run build` / `npm run lint`

## Source of truth
- `docs/design.md`: design spec. Visual and structure follow it.
  v1 deviations: nav is Projects · About; no LiveStatus, Build log or résumé.
- `docs/redesign-plan.md`: step-by-step plan. Do one step per request on the
  `redesign` branch; each step is one commit that passes lint and build.
  The owner makes every git commit: leave changes uncommitted and suggest a
  commit message instead.

## Rules
- Design tokens only (CSS variables in `src/app/globals.css`): no hard-coded
  colours, no shadows or borders on cards.
- Icons: only the sidebar contact links (Email, GitHub, LinkedIn) use
  `react-icons`, pinned to 5.5.0 (later versions dropped `SiLinkedin`).
  Everything else uses typographic glyphs (↗ ← → · [ ]).
- Themes: `white` and `paper` via `data-theme`. Dark is reserved, not shipped.
- Keep existing project content, URLs and deploy config (package.json scripts,
  next.config.ts). Don't downgrade `next` below 15.5.7 (RCE fix).
- Copy: English, first person, sentence case, no emoji.
- All docs and code comments are in English.
- Targets: ≥ 3 project cards above the fold on desktop, Lighthouse
  performance ≥ 90, full experience on mobile.
- Motion: CSS / View Transitions first; Motion only for layout animation;
  no GSAP or Three.js.
