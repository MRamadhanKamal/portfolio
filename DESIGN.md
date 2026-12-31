---
name: Ramadhan Kamal Portfolio
description: Crisp light-mode software engineering portfolio focused on recruiter scannability and CMS-ready static delivery.
colors:
  canvas: "#ffffff"
  surface: "#f8fafc"
  surface-hover: "#f1f5f9"
  ink: "#0f172a"
  ink-secondary: "#475569"
  ink-muted: "#64748b"
  border: "#e2e8f0"
  border-strong: "#cbd5e1"
  cobalt: "#2563eb"
  cobalt-hover: "#1d4ed8"
  cobalt-tint: "#eff6ff"
  cobalt-ink: "#1e40af"
  status-ok: "#16a34a"
typography:
  display:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "2.2rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  mono-meta:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.84rem"
    fontWeight: 500
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
  pill: "999px"
spacing:
  section-y: "84px"
  section-y-mobile: "60px"
  card-pad: "28px"
  card-pad-featured: "32px"
  gutter: "24px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-hover}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
  nav-cta:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
  project-card:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    padding: "{spacing.card-pad}"
  project-card-featured:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.card-pad-featured}"
  tag-badge:
    backgroundColor: "{colors.cobalt-tint}"
    textColor: "{colors.cobalt-ink}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
---

# Design System: Ramadhan Kamal Portfolio

## Overview
**Creative North Star: "The Clean Engineering Dossier"**
A straightforward, high-craft light-mode portfolio designed for quick recruiter screening across generalist Software Engineering roles. It replaces the previous dark-mode neon-red layout with clear hierarchy, generous breathing room, and verifiable engineering proof front and center.

Every surface stays calm and predictable so content leads: real metrics, direct links to repositories and case studies, and one-click contact channels. No gimmicks, glowing borders, or hover-only overlays interfere with reading on desktop or mobile.

**Key Characteristics:**
- Pure white canvas alternating with soft slate-tinted bands to separate major sections without heavy boxes.
- Single calm cobalt accent reserved exclusively for primary actions, outbound links, and featured highlights.
- Tabular monospace styling reserved strictly for dates, GPA, quantitative metrics, and compact stack metadata.
- Pre-rendered HTML paired with safe JSON hydration (`data/portfolio.json`) for zero-build CMS readiness.

## Colors
Neutral slate grays form the structural backbone so a single cobalt blue carries all interactive intent.

### Primary
- **Signal Cobalt** (`#2563eb`): Primary CTA buttons, outbound project links, contact values, and active focus rings.
- **Deep Cobalt** (`#1d4ed8`): Hover state for primary buttons and project links.
- **Cobalt Tint** (`#eff6ff`): Background fill for featured badges and text selection.
- **Cobalt Ink** (`#1e40af`): High-contrast text on Cobalt Tint, company names, and GPA emphasis.

### Neutral
- **Paper White** (`#ffffff`): Main page background and standard project cards.
- **Mist Surface** (`#f8fafc`): Alternating section bands (`Experience`, `Education`, `Footer`) and featured IIS card background.
- **Hover Mist** (`#f1f5f9`): Neutral badge and tech-tag fill.
- **Slate Ink** (`#0f172a`): Headings, brand mark, primary labels, and top-bar Contact button.
- **Body Slate** (`#475569`): Paragraphs, descriptions, bullet lists, and secondary nav links.
- **Muted Slate** (`#64748b`): Dates, metadata labels, footer copy, and metric captions.
- **Hairline Border** (`#e2e8f0`): Section dividers, card outlines, and horizontal ledger rows.
- **Strong Border** (`#cbd5e1`): Secondary button borders and card hover outlines.
- **Availability Green** (`#16a34a`): Small dot indicating open availability for Software Engineering roles.

### Named Rules
**The One Accent Rule.** Only interactive links, primary CTAs, and the featured badge use Signal Cobalt (`#2563eb`); decorative chrome stays strictly neutral slate.

## Typography
**Display / Body Fonts:** `Hanken Grotesk` (400–800) for all headings, prose, and UI labels, giving crisp contemporary geometry without feeling generic.
**Label-Mono Font:** `JetBrains Mono` (400–500) used strictly for dates, numeric highlights, GPA, and compact tech tags.

### Hierarchy
- **Display** (`Hanken Grotesk`, 800, `clamp(2.4rem, 5vw, 3.75rem)`, line-height `1.05`, tracking `-0.03em`): Hero name (`h1`).
- **Headline** (`Hanken Grotesk`, 800, `clamp(1.75rem, 3vw, 2.2rem)`, line-height `1.15`, tracking `-0.025em`): Section titles (`h2`).
- **Title** (`Hanken Grotesk`, 700, `1.25rem` / `1.45rem` featured, line-height `1.3`, tracking `-0.015em`): Project, role, and institution headings (`h3`).
- **Body** (`Hanken Grotesk`, 400–500, `0.96rem–1.125rem`, line-height `1.6–1.65`, measure `62–72ch`): Summaries, descriptions, and experience bullets.
- **Mono Meta** (`JetBrains Mono`, 400–500, `0.72rem–0.92rem`, `tabular-nums`): Highlight metrics, experience dates, certification years, tech tags, and contact values.

## Layout
A single centered container (`max-width: 1120px`, `24px` horizontal padding) structures the entire page with clear alternating bands (`84px` vertical padding on desktop, `60px` on mobile).

- **Header:** Sticky `70px` bar (`64px` on mobile) with subtle translucent white background (`rgba(255, 255, 255, 0.94)` + `8px` blur) and `1px` bottom border.
- **Hero:** Asymmetric 2-column grid (`1.45fr` copy / `0.55fr` portrait), followed by a `4`-column metrics strip separated by a `1px` top border. Collapses cleanly to 1 column at `900px` and a `2x2` metrics grid at `680px`.
- **Projects:** `2`-column CSS grid with the featured IIS card spanning full width (`grid-column: 1 / -1`); collapses to 1 column below `680px`.
- **Experience:** Stacked ledger rows with a fixed `220px` date column beside flexible role details; collapses to 1 column below `900px`.
- **Skills, Education/Certifications, Contact:** Balanced `2`-column grids collapsing cleanly to 1 column below `680px` (`900px` for credentials/contact).

## Elevation & Depth
Hierarchy relies primarily on crisp `1px` borders (`#e2e8f0`) and alternating background tints (`#ffffff` / `#f8fafc`) rather than heavy drop shadows.

### Shadow Vocabulary
- **Subtle Hover (`--shadow-sm`):** `0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.03)` — applied only on project card hover.
- **Ambient Lift (`--shadow-md`):** `0 6px 24px rgba(15, 23, 42, 0.06)` — frames the hero portrait and expanded mobile navigation drawer.

## Shapes
- **Small (`6px`):** Buttons, nav CTA, and skill chips.
- **Medium (`10px`):** Project cards.
- **Large (`14px`):** Framed hero portrait (`aspect-ratio: 4 / 4.4`, `object-position: center top`).
- **Pill (`999px`):** Status and category badges (`Featured`, `Final Project`, `Intern`).
- **Full Borders:** Every rounded container uses a uniform `1px` border; one-sided accent bars are avoided.

## Components
- **Primary Button:** Signal Cobalt fill (`#2563eb`), white `600`-weight text, `6px` radius, `11px 20px` padding; shifts to `#1d4ed8` with a subtle `-1px` lift on hover.
- **Secondary Button:** White fill with `1px solid #cbd5e1` border and Slate Ink text; tints to `#f8fafc` on hover.
- **Navigation Bar & Mobile Drawer:** Single-row desktop nav with solid Slate Ink `Contact` button; collapses into an accessible toggle menu (`aria-expanded`) below `680px`.
- **Project Card:** Flat white card (`#ffffff`, `1px solid #e2e8f0`, `10px` radius, `28px` padding) with header meta, readable summary, mono tech tags, and a separated bottom row of explicit outbound links. Featured variant spans full width on `#f8fafc`.
- **Experience Row:** Date-first horizontal ledger divided by `1px` top hairlines with bold role title, optional `Intern` badge, Cobalt Ink company name, bulleted impact list, and tech tags.
- **Contact Row:** Clean bordered list mapping human-readable channel labels on the left to monospace cobalt links on the right.

## Do's and Don'ts
### Do:
- **Do** keep body text contrast above WCAG AA using `#0f172a` and `#475569` on `#ffffff` or `#f8fafc`.
- **Do** keep every project repository and case study directly clickable (including both CNN Face Recognition GitHub repos).
- **Do** use `font-variant-numeric: tabular-nums` on all dates, GPA figures, and impact metrics.
- **Do** update content through `data/portfolio.json` (or `/admin` CMS) rather than duplicating markup manually.

### Don't:
- **Don't** add glowing borders, neon shadows, or dark-mode gradient heroes that compete with content.
- **Don't** place kickers or eyebrows above headings.
- **Don't** hide essential outbound links inside hover-only overlays that break on touch devices.
- **Don't** substitute emojis for UI icons; use crisp inline SVGs matching existing stroke weight (`1.75–2px`).
