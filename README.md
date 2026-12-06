# CYBER — Enterprise AI Security

CYBER is positioned as a bespoke enterprise AI security engagement. The website explains a model-agnostic control approach around AI identity, authority, runtime policy, inspection and evidence.

## Stack

- React 19 + Vite
- TanStack Charts 1.5 for interactive funnel, gauge, network, globe, density and hexbin visualizations
- Radix Accordion primitives using the ReUI/shadcn composition pattern
- LogoForge's published 1,032-entry logo catalogue and SVG endpoints
- Netlify Forms for enterprise enquiries

## Pages

The application is a responsive single-page React site with routes for:
- / — positioning, ecosystem directory, real-world risk research and conceptual architecture
- /platform — capability model, funnel and gauge
- /architecture — static conceptual architecture and control principles
- /security — ARTEX case study, independent threat research, failure modes and incident disclosures
- /company — principles and positioning
- /contact — private enterprise briefing form
- /thanks — enquiry confirmation

## Run locally

Requires Node.js 20 or later.

    npm install
    npm run dev

Create a production build:

    npm run build
    npm run preview

## Netlify

netlify.toml configures npm run build and publishes dist. The public _redirects file supports client-side routes. The static Netlify Forms declaration is retained in index.html; the React form posts to the same form name.

Before accepting live enquiries:
1. Configure Netlify Forms notifications, access controls and retention.
2. Publish an approved privacy notice and legal disclosures for the operating entity and jurisdictions served.
3. Confirm all product capabilities, integrations and enforcement language against the actual implementation.
4. Confirm the canonical domain and update the canonical URL, Open Graph URL, robots.txt and sitemap.xml if a custom domain is introduced.
5. Run production browser QA, responsive/accessibility checks and a real form submission test.

## Design and source references

See DESIGN.md, COMPONENTS.md and THIRD_PARTY_NOTICES.md.

The site labels product UI and chart datasets as illustrative. LogoForge entries are a technology reference catalogue, not proof of CYBER integrations, partnerships, certifications or endorsements. The actual integration and enforcement coverage must be validated per deployment.

## Trust and content discipline

The site avoids fabricated customers, certifications, performance statistics, software demos and absolute guarantees. Visuals communicate the security model and threat landscape; they are not presented as live product interfaces. CYBER is not represented as a truth engine or a guarantee against hallucination or misalignment. Its positioning is about governing identity, access, actions and evidence, subject to verified product capabilities.
