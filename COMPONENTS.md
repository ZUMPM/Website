# UI implementation references

This rebuild uses the actual component and chart ecosystems referenced in the design brief rather than drawing decorative one-off SVGs.

## ReUI

- ReUI component catalogue: https://reui.io/components/
- Accordion composition follows the public c-accordion-1 registry example and the Radix accordion primitive used by ReUI:
  https://github.com/keenthemes/reui/blob/main/public/r/styles/radix-nova/c-accordion-1.json
  https://github.com/keenthemes/reui/blob/main/components/ui/accordion.tsx
- Logo stacks adapt the c-avatar-10 grouped-avatar pattern for organisation marks:
  https://github.com/keenthemes/reui/blob/main/public/r/styles/base-nova/c-avatar-10.json

## Charts

- The charts use TanStack Charts' actual React adapter, marks, spatial algorithms, network layout and geo marks.
- The funnel, gauge, tooltip, force-directed network, orthographic globe, density contour and hexbin patterns are based on public examples in the TanStack Charts source repository:
  https://github.com/TanStack/charts/tree/main/benchmarks/conformance/cases
- Relevant example sources:
  - 125-sales-funnel
  - 78-gauge
  - 132-shadcn-tooltip-advanced
  - 40-force-directed-network
  - 104-orthographic-globe
  - 39-density-contours
  - 43-hexbin-density
- TanStack Charts is MIT licensed: https://github.com/TanStack/charts/blob/main/LICENSE

## Logos

- The technology catalogue is sourced from LogoForge's published data/logos.json:
  https://github.com/terravidhal/logoforge/blob/main/data/logos.json
- Logo images are loaded from LogoForge's published SVG endpoints. LogoForge notes that brand assets remain subject to their respective owners' trademark and brand-use guidelines.
- Logo presence is descriptive only. It does not claim a native CYBER integration, partnership, certification or endorsement.


## Exact visual references

The installed chart components are authored with TanStack Charts APIs and example patterns corresponding to the chart references supplied for this redesign:

- Funnel: https://www.shadcn.io/charts/funnel
- Gauge: https://www.shadcn.io/charts/gauge
- Tooltip: https://www.shadcn.io/charts/tooltip
- Network: https://www.shadcn.io/charts/network
- Globe: https://www.shadcn.io/charts/globe
- Hexbin: https://www.shadcn.io/charts/hexbin
- Density: https://www.shadcn.io/charts/density

The implementation uses the public TanStack Charts v1.5.0 APIs and matching conformance examples. It does not embed screenshots or hand-drawn lookalikes.
