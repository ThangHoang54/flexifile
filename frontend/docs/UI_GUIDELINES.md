# FlexiFile UI & Copy Guidelines

Keep future frontend updates consistent with these rules. Every rule below matches the tokens in `src/core/styles/index.css` and keeps Impeccable checks at zero issues.

## 1. Palette & Contrast

- **Page background**: `#F5F6F8` (`bg-paper`). Keep it cool-neutral; do not use cream or beige tints.
- **Surfaces**: `#FFFFFF` (`bg-surface`) for cards and inputs, `#E9ECF0` (`bg-surface-subtle`) for recessed fills, and `#161615` (`bg-chassis`) for dark footer and telemetry bars.
- **Primary accent**: Signal Vermilion `#C2410C` (`bg-accent` / `text-accent`), hover `#9A3412` (`bg-accent-dark`), soft tint `#FFF1EB` (`bg-accent-soft`). Use `#FB923C` (`text-accent-bright`) only on dark `#161615` backgrounds.
- **No rainbow or purple accents**: Do not add purple/violet highlights, multi-color gradient bars, or per-card color cycling.
- **Contrast floor**: Every text label and input placeholder must stay at or above 4.5:1 WCAG AA. Use `placeholder:text-subtle` (`#57585C`) on light inputs and `placeholder:text-chassis-muted` (`#B8B5AD`) on dark inputs. Never use `slate-400` for readable text.

## 2. Typography

- **UI & Headings**: `Nunito` (`500`–`900`), loaded in `index.html`. Headings use `font-extrabold` and tight tracking (`-0.02em`).
- **Technical text**: `JetBrains Mono` (`font-mono`) for file extensions (`.pdf`, `.webp`), step numbers (`01`, `02`, `03`), and `tabular-nums` counters.
- **Minimum size**: `12px` (`text-xs`) is the floor for all UI text, badges, and metadata. Do not use `text-[10px]` or `text-[11px]`.
- **Line wrapping**: Use `text-balance` on headings and `text-pretty` on descriptions and subtitles so single words do not strand alone on the last line.

## 3. Buttons & Surfaces (Duolingo Tactile Style)

- **Buttons**: Use `src/shared/components/Button.jsx` or the `.btn-duo-*` classes in `index.css` (`btn-duo-accent`, `btn-duo-primary`, `btn-duo-secondary`, `btn-duo-success`, `btn-duo-dark-outline`).
  - Shape: `rounded-2xl`, `border-2`, bold uppercase tracked label.
  - Feel: Use a thicker native bottom border (`border-b-[5px]`) that collapses to `border-b-2` + `translateY(3px)` on `:active`. Do not use hard-offset `box-shadow: 0 4px 0` (triggers Impeccable's hard-offset-shadow advisory).
- **Navbar**: Keep right-side controls at a uniform `h-10` height with quiet utility buttons (Search, GitHub) and one primary 3D CTA. Active nav links use the framed pill (`bg-accent-soft text-accent border-2 border-accent/40`).
- **Cards & inputs**: Use `rounded-2xl border-2 border-line border-b-[5px] border-b-line-strong` for tactile cards. Inputs use `rounded-2xl border-2 border-line-strong` and `focus:border-accent`.
- **No nested cards**: Never place a bordered rounded card inside another bordered rounded card. Separate sections inside a panel with `border-t-2 border-line` dividers.

## 4. Headings, Icons & Motion

- **Heading order**: Keep strict `h1 -> h2 -> h3` hierarchy on every page. Never skip a level.
- **No kickers above headings**: Do not place tracked-caps eyebrow `<p>` labels directly above `<h1>`, `<h2>`, or `<h3>`.
- **No stacked icon tiles**: Do not stack a standalone 40px–48px icon box above a heading. Place icons inline beside the heading or inside a shared header bar.
- **Single focus ring**: Keep `:focus-visible` outlines clear for keyboard users. When an `<input>` sits inside a rounded `<form>` with `focus-within:border-accent`, add `focus-visible:outline-none` on the inner input so it never draws a double box.
- **Calm motion**: Use short `ease-out` transitions (100–250ms). Never use `animate-bounce` or elastic easing, and always respect `prefers-reduced-motion`.

## 5. Copy & Tone

- Write plain, direct sentences that say what the tool actually does.
- Skip filler phrases ("seamless", "leverage", "utilizing", "enterprise-grade", "from classroom to boardroom", "fast, private, and free").
- Avoid em dashes (`—`) in UI copy; use periods, commas, or colons instead.
- Any external media or audio (such as Pexels photos or CC BY 4.0 radio tracks) must be legally licensed and include visible source attribution where required.
