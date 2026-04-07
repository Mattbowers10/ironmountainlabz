# Mintlify.com Page Topology

## URL: https://www.mintlify.com/

## Overall Layout
- Single-page scroll, no scroll snap
- Max content width: ~1200px centered
- Dark/light mode toggle (defaults to system preference, stores in localStorage `isDarkMode`)
- Fonts: Inter (body), Geist Mono (code/tags)

## Sections (top to bottom)

| # | Name | Interaction Model | Notes |
|---|------|-------------------|-------|
| 1 | Navbar | Scroll-driven (shrinks/changes on scroll) + click dropdowns | Fixed/sticky top |
| 2 | Hero | Static | Full-width, large headline, CTA, hero illustration |
| 3 | Intelligence Age Features | Static (3–4 card grid) | "Built for the intelligence age" |
| 4 | Enterprise Spotlight | Static | Dark card, "Explore for enterprise" CTA |
| 5 | Anthropic Customer Story | Static | Featured case study with metrics |
| 6 | Customer Logos | Static | "Loved by your favorite companies" |
| 7 | Customer Stories Carousel | Click-driven (prev/next arrows) | Rotating case studies |
| 8 | CTA Banner | Static | "Make documentation your winning advantage" |
| 9 | Pricing Preview | Static | "Pricing on your terms" |
| 10 | Start Building CTA | Static | "Deploy your documentation in minutes" |
| 11 | Footer | Static | Multi-column with links + status |

## Z-index Layers
- Navbar: above everything (z-50 or similar)
- Hero illustration: z-index below text
- Background gradients: z-index -1

## Sticky/Fixed Elements
- Navbar is sticky top

## Dark/Light Mode
- Default: respects system preference
- Toggle in navbar
- Class-based: `.dark` on root element
