---
name: CYBER
description: A restrained, modern enterprise AI security identity with warm technical neutrals, quiet green accents and clear product surfaces.
colors:
  canvas: "#FBFCFA"
  surface: "#FFFFFF"
  ink: "#18221B"
  muted: "#657067"
  hairline: "#E3E9E2"
  green: "#4F704F"
  green-dark: "#314B35"
  green-pale: "#EDF3EB"
typography:
  display: "Manrope"
  body: "DM Sans"
  mono: "IBM Plex Mono"
rounded:
  small: "7px"
  medium: "9px"
  large: "12px"
  panel: "15px"
---

# CYBER — Design system

## Direction

The site is a calm, product-led enterprise experience. It should feel like a serious security product and advisory engagement—not a futuristic concept page, consumer SaaS template or decorative cyberpunk scene.

## Visual principles

- Show the product, not decoration. Prefer real interface patterns, decision records, activity views, policy states and system relationships.
- Use real components. Use ReUI composition patterns for accordions, disclosure and grouped logos. Use TanStack Charts for data visualizations.
- Make complexity navigable. Long provider lists live behind a clear expand action, search and category filters. Details open in place and remain keyboard accessible.
- Use real brand marks. Load technology logos from LogoForge's public SVG catalogue. Keep their role descriptive; never imply an integration or partnership from a logo.
- Keep the page alive but quiet. Use responsive tabs, expandable details, search, tooltips, subtle entrance transitions and hover feedback. Respect reduced-motion preferences.
- Use honest data. Every synthetic chart and mock interface is explicitly labelled illustrative, not customer telemetry or a live control plane.

## Color and typography

The canvas is a near-white neutral (#FBFCFA), surfaces are white, text is deep green-black (#18221B), and the main accent is a muted forest green (#4F704F). Borders are soft neutral (#E3E9E2). Avoid neon green, purple-blue gradients, glass effects and glowing decorative objects.

Manrope is used for display headlines, DM Sans for body copy and IBM Plex Mono for event IDs, metadata and chart labels. Headlines are compact but readable; body text uses comfortable 1.65–1.8 line height.

## Layout

- Desktop content width: approximately 1180px.
- Desktop section spacing: 64–90px.
- Mobile gutters: 16–20px.
- Use editorial two-column layouts for introductions, product previews and architecture explanations.
- Use card grids only where content is meaningfully grouped.
- The homepage hero visual is a product-workspace concept with tabs and expandable evidence—not a decorative illustration.

## Interaction patterns

- Header navigation collapses to an accessible mobile menu.
- Provider catalogue expands in place and supports search, category filtering and progressive loading.
- Incident cards reveal supporting detail and sources with an accordion.
- Dashboard tabs switch between activity, policy and identity views; evidence expands in place.
- Charts expose hover/focus tooltips and are labelled as illustrative.
- Buttons, tabs and links have visible focus and hover states.
- Respect prefers-reduced-motion.

## Component sources

See COMPONENTS.md for the ReUI and TanStack Charts source references and examples. src/components/accordion.jsx follows the ReUI/shadcn accordion composition. src/components/charts.jsx uses TanStack Charts marks, scales, tooltip, network layout, geo shapes and spatial binning.

## Trust and claims

Do not claim all LogoForge entries are supported integrations. The directory is a technology reference index. Confirm native connectors, inspection and enforcement paths against the actual product and deployment.

Do not claim that CYBER makes models truthful, eliminates hallucinations or guarantees alignment. Use precise language around identity, delegated authority, policy evaluation, runtime inspection and evidence.
