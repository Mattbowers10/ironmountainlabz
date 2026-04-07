# Customer Section Specification

## Overview
- **Target file:** `src/components/CustomerSection.tsx`
- **Interaction model:** Click-driven carousel (prev/next arrows)
- Covers: Anthropic spotlight + logos strip + stories carousel

## Part 1: Anthropic Customer Story Spotlight

### DOM Structure
```
<div> (dark card, enterprise section)
  <div> (left: text content)
    <p> "See how Anthropic accelerates AI development with Mintlify"
    <a> "Read story" with arrow
    <div> (metrics)
      <div> metric: "2M+" / "Monthly active developers"
      <div> metric: "3+" / "Products serviced: Claude API, MCP, and Claude Code"
  <div> (right: Anthropic illustration/image)
    <img src="/images/customers/anthropic.webp">
```

### Styles
- Container: background var(--background-soft), border var(--border-sub), border-radius 1.5rem
- Padding: 2rem–3rem
- Two-column layout on desktop, stack on mobile
- Quote text: font-size 1.125rem, font-weight 500, color var(--text-main), line-height 1.5
- Metric value: font-size 2rem, font-weight 700, color var(--brand)
- Metric label: font-size 0.875rem, color var(--text-soft)

## Part 2: Customer Logo Strip

### Text
- "Loved by your favorite companies"
- "From frontier AI companies to consumer brands, leaders across industries scale knowledge with Mintlify."

### Logos displayed (text fallbacks if SVGs unavailable)
- Anthropic
- Coinbase
- HubSpot
- Zapier
- AT&T
(Additional logos likely: Perplexity, X, Lovable, Vercel, etc.)

### Styles
- Section: py-16 px-6
- Logo strip: display flex, gap 3rem–4rem, align-items center, justify-content center
- Each logo: opacity 0.5, filter: grayscale(1)
- Hover: opacity 1, filter: grayscale(0)
- Transition: 0.15s ease

## Part 3: Customer Stories Carousel

### DOM Structure
```
<div> (carousel container, overflow hidden)
  <div> (slides wrapper, flex, transition: transform 0.4s ease)
    CustomerCard × N
  <div> (controls: prev/next buttons)
    <button> "Previous slide"
    <button> "Next slide"
```

### Customer Story Cards
Each card has:
- Company name
- Cover image (from /images/customers/)
- Description (1-2 sentences)
- "Read story" link with arrow icon

Stories list:
1. Perplexity - `/images/customers/perplexity.webp` - "How Perplexity transformed its documentation into an AI-native developer experience that matches the pace of its product development"
2. X - `/images/customers/x.webp` - "How X is using Mintlify to power the developer experience for the global town square"
3. Kalshi - `/images/customers/kalshi.webp` - "How Kalshi helps developers discover what's possible faster and ultimately drive broader adoption of its prediction markets."
4. Cognition - `/images/customers/cognition.webp` - "How Cognition scaled their documentation to mirror their product ethos"
5. Together AI - `/images/customers/togetherai.webp` - "How Together AI scaled their documentation into a developer experience that mirrors their own ethos"
6. Laravel - `/images/customers/laravel.webp` - "How Laravel scaled world-class documentation across 10+ products"
7. Replit - `/images/customers/replit.webp` - "Learn how Replit uses Mintlify to turn documentation into a fast, collaborative, and accessible workflow"
8. Lovable - `/images/customers/lovable.webp` - "How Lovable scaled their onboarding and support with Mintlify's AI-native documentation"
9. Vercel - `/images/customers/vercel.webp` - "How Vercel scaled their API reference collection with Mintlify"
10. Fidelity - `/images/customers/fidelity.webp` - "Read more about how Fidelity meets enterprise-level documentation needs with Mintlify"
11. Anaconda - `/images/customers/anaconda.webp` - "Anaconda freed its engineers from maintaining custom documentation infrastructure"
12. Loops - `/images/customers/loops-cover.webp` - "How the Loops engineering team keeps documentation accurate, discoverable, and integrated"

### Card Styles
- width: ~320px–360px (desktop), full-width (mobile)
- background: var(--background-soft)
- border: 1px solid var(--border-sub)
- border-radius: 0.75rem
- overflow: hidden
- hover: border-color brightens

### Card image
- aspect-ratio: 16/9 or ~3/2
- width: 100%
- object-fit: cover

### Card content area
- padding: 1rem 1.25rem 1.25rem

### Card description
- font-size: 0.875rem
- color: var(--text-soft)
- line-height: 1.5
- display: -webkit-box; -webkit-line-clamp: 3; overflow: hidden

### "Read story" link
- font-size: 0.875rem
- font-weight: 500
- color: var(--text-main)
- display: flex; align-items: center; gap: 0.375rem
- hover: color var(--brand)
- ArrowRightIcon 14px

### Navigation Buttons (prev/next)
- background: var(--background-soft)
- border: 1px solid var(--border-sub)
- border-radius: 50%
- width: 2.5rem; height: 2.5rem
- hover: background var(--background-main), border-color var(--border-solid)

## Carousel Behavior
- Shows 3 cards at a time on desktop, 1 on mobile
- Clicking "next" slides to show next set
- Smooth transform transition: 0.4s ease

## Responsive Behavior
- Desktop: 3 cards visible, prev/next controls
- Tablet: 2 cards
- Mobile: 1 card, swipe gesture support
