---
name: CYBER
description: Original enterprise AI security infrastructure identity. A precise, restrained system built around warm technical neutrals, deep ink and a signal-lime accent.
colors:
  canvas: "#F3F5EF"
  surface: "#FFFFFF"
  ink: "#10170F"
  ink-secondary: "#222D20"
  muted: "#667260"
  quiet: "#8B9684"
  hairline: "#DCE3D6"
  night: "#0C130D"
  night-raised: "#1A2114"
  accent: "#C9F36B"
  accent-deep: "#9BBD58"
  accent-muted: "#DCE9C6"
typography:
  display: "Manrope"
  body: "Manrope"
  mono: "DM Mono"
  display-weight: 600
  body-weight: 400
  label-weight: 400
rounded:
  none: "0px"
  micro: "1px"
  small: "5px"
  medium: "9px"
  large: "12px"
  pill: "999px"
spacing:
  base: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
  section: "80px responsive"
---

# CYBER — Design language

## Positioning

CYBER is the security control plane for enterprise AI. It helps organizations discover agents and models, govern identities and permissions, inspect runtime behaviour, intervene in unsafe actions, and retain evidence of security decisions.

The visual identity should communicate infrastructure-grade reliability, operational clarity, and quiet confidence. It is not a consumer AI product and should never look playful, speculative, or alarmist.

## Visual principles

- **Clarity over spectacle.** Use strong type hierarchy, deliberate grids, restrained motion and ample negative space.
- **Technical, not theatrical.** Explain systems through architecture, policy surfaces, event records and product UI. Never use hooded figures, glowing locks, cartoon shields or hacker tropes.
- **One signal accent.** Signal lime is reserved for state, active paths, emphasis and primary actions. It should remain rare on light surfaces.
- **Light and dark in balance.** Warm near-white is the primary canvas. Deep ink is used for the architecture and statement bands, not as a blanket background.
- **Evidence over assertion.** Do not invent customers, logos, certifications, uptime figures, breach statistics or compliance claims.
- **Sharp geometry.** Use crisp rectangles, fine borders and modest radii. Avoid oversized rounded cards and glassmorphism.

## Typography

Manrope is the display and body face. Headlines use weight 600, tight tracking and compact leading. Body copy is calm, readable and typically 12–14px for dense technical presentation, 14–16px for primary narrative. Use 1.65–1.8 line-height and keep paragraph widths comfortably short. DM Mono is used for metadata, section indices, system labels, event identifiers and architecture annotations.

## Layout

- Center content in a maximum-width 1180px container.
- Responsive page gutters use a fluid 20–64px range, narrowing to 20px on small mobile screens.
- Use a restrained 12-column editorial grid, 72–92px desktop section rhythm, 58–62px mobile rhythm, and hairline rules.
- Keep product diagrams legible and purposeful. Prefer a single clear architecture illustration to multiple decorative cards.
- Break down complex ideas with indexed sections and consistent metadata labels.
- Mobile layouts collapse to one column; architecture diagrams reflow into stacked source, policy and destination groups.

## Color use

- Canvas: #F3F5EF
- Surface: #FFFFFF
- Primary ink: #10170F
- Secondary ink: #222D20
- Muted text: #667260
- Hairline: #DCE3D6
- Dark surface: #0C130D
- Signal lime: #C9F36B
- Deep accent: #9BBD58

Use warm technical neutrals as the base. The lime accent is a signal, not a fill color: reserve it for active states, small emphasis, and the primary light-surface accent. Dark surfaces use layered forest-ink tones, quiet grid lines and restrained green light. Avoid generic blue-purple gradients, glassmorphism, and glowing decorative objects.

## Motion

Use short, precise transitions (160–280ms) for controls and hover states. Use restrained 500–700ms reveals only where they help establish reading order. Respect prefers-reduced-motion. Never make essential information dependent on animation.

## Components

- **Primary CTA:** 52px minimum height, compact 5px radius, deep-ink surface, subtle inset highlight and soft directional arrow capsule. Hover uses a restrained shimmer sweep and slight inline-arrow movement; active returns to baseline.
- **Secondary action:** editorial text link with a circular arrow affordance; hover increases the gap and moves the arrow slightly.
- **Navigation:** translucent warm canvas, fine bottom rule, active underline, strong mobile sheet with full-width link targets.
- **Eyebrow:** uppercase DM Mono, 7–8px, generous tracking, muted tone and short signal rule.
- **Bento surface:** crisp 7px radius, fine border, layered neutral fill and one differentiated dark or tinted surface. Use cards to create hierarchy, not as a default wrapper for every paragraph.
- **Policy result:** semantic state text, status marker, concise rationale and metadata. Color must never be the only signal.
- **Technical panel:** layered near-black/forest surface, low-contrast grid, precise separators and a single lime signal.
- **Architecture node:** compact rectangular block with monogram, title and descriptive sublabel.
- **Capability row:** index, narrative, compact product visualization and directional affordance; hover adds a subtle surface lift.
- **Footer:** dark forest-ink surface, restrained columns, compact utility links and a concise brand principle.

The site is intentionally static HTML/CSS/JS. Shadcn patterns are adapted to the existing architecture rather than introducing an unnecessary React toolchain or duplicate component system.

## Content and trust rules

Use precise language: agent identity, delegated permissions, tool execution, model interactions, runtime inspection, policy enforcement, evidence and auditability. Frame capabilities as product intent until implemented and validated. Do not imply certifications, customer adoption, measured outcomes or integrations that have not been confirmed. Contact details using the .example domain are placeholders and must be replaced before launch.

## Responsive and accessibility requirements

Maintain semantic heading order, visible focus states, keyboard-operable navigation, descriptive link labels, sufficient contrast, responsive layouts and reduced-motion support. Never communicate a status using color alone.

## Unified implementation standard (current)

The stylesheet is organized as a shared component system with base rules and explicit responsive/theme sections. Edit the component's authoritative rule in place; never append another override layer. Keep spacing and typography compact enough to support scanning.

### Action hierarchy
- **Primary button:** solid forest-ink fill, 54px control height, 5px radius, strong readable label and one integrated trailing arrow area separated by a fine rule.
- **Compact primary button:** same construction at 42px for the global header.
- **Secondary action:** plain editorial link with a small outlined arrow circle. Do not style it like a second primary button.
- Keep one inline arrow treatment. Avoid side-tab arrows, duplicate arrow circles, persistent glow or large decorative button layers.

### Reading and content surfaces
- Primary narrative copy is 14–17px with comfortable 1.7–1.85 line-height.
- Dense technical metadata may use DM Mono at 7–9px, but metadata must remain subordinate to readable content.
- Introductory explanations, capability descriptions, process steps, security principles, trust points, contact topics and company values each sit in intentional bordered surfaces.
- Use a tinted callout for important implementation notes and conceptual-model disclaimers.
- Do not put every paragraph in a card. A surface must represent a meaningful content group.

### Component consistency
- Shared inner-page introductions use the same heading-and-explanation composition.
- Feature, capability, process, security, trust and contact blocks use a consistent border, radius, spacing and type hierarchy.
- Product panels use deep forest surfaces, subtle separators and explicit concept/illustrative labels where the UI is not connected to a live system.
- Hover motion is limited to small lifts and border/surface changes. No information is hidden behind hover.
- Mobile navigation is positioned relative to the sticky header and remains keyboard-operable.

### Homepage hero standard

The homepage opening is the primary product explanation and should be treated as a composed product experience, not a decorative banner.

- Keep the headline memorable and the supporting sentence explicit about the control plane's role between enterprise AI and the systems it can reach.
- The first-screen hierarchy is: positioning label, headline, concise explanation, one primary action, one secondary exploration action, then the product decision visual.
- The product visual must show a comprehensible sequence: identified agent, requested action and resource, policy decision, and trace/evidence. Keep concept-model language visible until a real product is connected.
- Use a quiet technical grid and restrained environmental light to frame the product panel; avoid ornamental effects that compete with the policy decision.
- At tablet widths, stack the copy and product visual before the two-column composition becomes cramped. Keep the product panel readable rather than shrinking its interface indefinitely.

## Maintenance
- Keep one authoritative rule for each component. Edit the relevant component rule in place instead of appending another global refinement layer.
- Test all six existing marketing pages at desktop and mobile widths before considering the design complete.
- Preserve the current page count. Do not create new pages as a substitute for improving the existing experience.


## Appearance system (December 2026)

- Every marketing page exposes the same compact icon-only appearance control in the primary header.
- The control toggles light and dark themes, exposes its current state through `aria-pressed`, and updates its accessible label to describe the next action.
- An early head bootstrap applies the saved preference before the stylesheet paints, avoiding a light-to-dark flash during navigation.
- An explicit user choice is stored as `cyber-theme`; when no choice exists, the operating-system preference is used. System changes are respected until the visitor makes an explicit choice.
- The selected theme is synchronized across open tabs and retained across all six marketing pages.
- Dark mode is a full surface and typography treatment, not a global inversion: content surfaces, diagrams, policy panels, controls, borders, and muted text each use intentional contrast.
- The 404 page respects the same saved/system appearance preference.
- Keep the control small, keyboard-operable, visible at mobile widths, and consistent in placement. Do not add a second theme control elsewhere.

## Editorial grid and interaction refinement

- Use a centered content rail with precise vertical alignment lines and quiet full-width horizontal section rules. The lines should frame the content and make the page feel like one composed system, not a stack of unrelated modules.
- Preserve the existing CYBER palette and product-led visuals; borrow only the reference's structural discipline, whitespace, linework and compact scale.
- Keep display typography confident but controlled. Headline sizing must respond to available width and avoid forcing excess vertical height, especially on mobile.
- Buttons use a clean inline arrow at the end of the label—not a segmented side-tab arrow. Hover feedback is a restrained, short shimmer plus a slight arrow movement; avoid persistent glow or large lift effects.
- The theme system and grid must not cause layout shifts or vertical jumps when toggled. Theme changes affect color and surface tokens only; honor reduced-motion preferences.
- Maintain one authoritative component rule in the CSS source. Theme and responsive rules belong in clearly marked sections; remove abandoned override tails when consolidating rather than continuing to append patches.


## Research-informed layout discipline (December 2026)

These are adapted principles, not copies of another company's visual identity:

- **Alignment is a relationship.** Align headlines, supporting copy, diagrams, section labels, and card edges to shared rails or baselines. Use intentional optical corrections only after the grid is consistent.
- **Whitespace groups content.** Keep related title + explanation + content close enough to read as a unit; use larger gaps and fine rules to separate different topics. Avoid both over-cardifying prose and letting meaningful copy float without a clear group.
- **Responsive is a layout behavior, not shrinkage.** Change column count, text measure, and section rhythm when the available width changes. Validate narrow, intermediate, laptop, and wide desktop widths.
- **Typography earns its scale.** Reserve very large display type for the hero and a small number of statement moments. Use restrained section headings, readable body copy, short line lengths, and enough leading for technical language.
- **Stable geometry matters.** Avoid fixed heights for text-led cards where content may wrap; prefer intrinsic sizing and min-height only when a visual composition truly needs a baseline.
- **Design all states.** Theme, focus, hover, active, mobile navigation, long text, and reduced-motion states must remain legible and avoid layout shifts.
- **Reference reading:** [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines), [Apple Layout HIG](https://developer.apple.com/design/human-interface-guidelines/layout), [Apple Typography HIG](https://developer.apple.com/design/human-interface-guidelines/typography), [Google responsive design guidance](https://web.dev/articles/accessible-responsive-design), [UAE Design System spacing guidance](https://designsystem.gov.ae/guidelines/layout-and-spacing), and [shadcn.io layout guides](https://www.shadcn.io/ui/guides). CYBER borrows the principles of clear grid lines, consistent spacing, accessible hierarchy, and intentional composition—not external brand styling.


## Current layout refinement — inset and composition standard

The December 2026 composition pass applies these decisions to the existing homepage and five subpages. It intentionally does not change the established CTA button geometry or arrow treatment.

- The homepage hero now uses a slightly shorter vertical composition and a restrained heading scale; the product visual has a larger outer inset and more breathing room between its identity, request, decision, and evidence rows.
- Nested product UI surfaces use their own internal padding rather than placing labels directly against panel edges. Border lines should frame a content group, not intersect its visual rhythm.
- The policy explorer uses balanced flexible columns, an adaptive outer inset, and a generously padded decision panel. On mobile it stacks with clear separation and fluid padding instead of forcing a cramped two-column arrangement.
- Editorial cards, architecture nodes, feature blocks, timeline items, security panels, trust points, and contact panels use consistent responsive inset ranges. Text-led cards should prefer intrinsic height over arbitrary minimum heights.
- Dark theme needs explicit treatment for every white/off-white surface, metadata, body text, and technical visualization. Theme state must preserve the same layout and visual hierarchy—not merely recolor the page background.
- Mobile header retains the small theme control beside the navigation affordance; it should remain reachable and not disappear with the desktop-only action group.
- Check long labels, dense technical data, narrow widths, and theme changes for overflow and wrapping. A good design remains stable when text reflows.
- CTA controls are a protected design element: do not change button shape, integrated arrow, hover shimmer, or interaction treatment as collateral to spacing edits. Only change them when the user explicitly asks.

The current source-level audit checks CSS braces, JavaScript parsing, repeated IDs, local hash targets, and common page structure. Browser-rendered visual review remains a separate required quality gate; source checks cannot prove visual perfection.


## Premium composition overhaul — December 2026

The redesign pass consolidates the visual direction around a wider but controlled 1240px editorial rail, more deliberate page gutters, a calmer warm-neutral canvas, compact high-contrast typography, fine framing borders, and a consistent six-pixel component radius. Major layouts now have stronger title-to-explanation relationships and less loose, vertically stretched composition.

### Homepage opening
- The hero uses a measured two-column balance with copy constrained to a readable measure and a larger, more spacious product decision visualization.
- The concept UI has more inset padding at the overall frame, content rail, identity, action/resource row, decision block, and evidence summary. The visual remains explicitly labeled a concept model.
- The background grid and green ambient tone are restrained to frame the product rather than compete with it.

### Shared layout
- Page introductions, editorial copy groups, feature blocks, capability rows, diagrams, contact panels, and policy explorer share consistent borders, surface contrast, padding, and readable type.
- Section spacing scales fluidly with viewport width; text-led components favor intrinsic height and responsive reflow over rigid dimensions.
- Architecture nodes and policy modules use defined internal spacing and distinct surface levels so labels and descriptions remain visually grouped.
- The existing CTA construction, height, integrated arrow separator, hover shimmer, and hierarchy are preserved unchanged.

### Verification boundary
This pass is a source implementation update. It does not claim a complete browser screenshot audit or pixel-level visual acceptance until all pages are rendered at the requested desktop, tablet, and mobile widths in both themes. Browser-based comparison remains a release gate, not something CSS inspection alone can certify.


## Incident-led enterprise narrative and original visual assets — December 2026

This design pass restructures the homepage into a sharper executive risk narrative, with a model-agnostic positioning rail, documented incident cards, plausible enterprise consequence scenarios, and a dedicated hallucination-to-action section. The message focuses on capable agents pursuing narrow objectives through tools and permissions, not cinematic or guaranteed “AI goes rogue” claims.

### Original illustrations
Five hand-authored SVG assets in `assets/visual-*.svg` are used throughout the homepage, platform, architecture, security, company, contact and 404 pages. They depict risk pathways, model-provider diversity, policy boundaries, evidence, and output validation. These are original conceptual visuals, explicitly not live telemetry or verified product screenshots.

### Enterprise positioning
The site now emphasizes private technical briefings, deployment-specific architecture, threat modeling, integration boundaries, assurance requirements, and bespoke engagement. It intentionally contains no pricing, subscription tiers, self-serve checkout, or generic buy-now CTA.

### Model/provider compatibility
Homepage names OpenAI, Anthropic, Google, Meta, Mistral, Azure, AWS, NVIDIA, open-weight and private models as representative ecosystems. This is positioning for model-agnostic design, not an assertion that every model has an existing certified connector. Integration and enforcement coverage is qualified as validated per deployment and execution path.

### Incident research
See `INCIDENTS.md` for source links, documented facts, attribution, wording limits and editorial guardrails. The site covers OpenAI/Hugging Face July 2026, EchoLeak/Microsoft 365 Copilot 2025, OpenAI’s wider misalignment review, UK AISI’s evaluation disclosure, and NIST’s confabulation risk. Claims distinguish confirmed incidents from plausible enterprise impact scenarios.

### Verification boundary
This is a source-code implementation with structure, link and CSS checks. A browser-based visual QA pass at desktop/tablet/mobile breakpoints, light/dark themes, image loading, and console/error checks remains required before visual acceptance or merge.
