# Intelligence Age Section Specification

## Overview
- **Target file:** `src/components/IntelligenceAgeSection.tsx`
- **Interaction model:** Static

## DOM Structure
```
<section> (py-24, px-6)
  <div> (container max-w-[1200px] mx-auto)
    <div> (section header, mb-16, text-center or left-aligned)
      <h2> "Built for the intelligence age"
      <p> description
    <div> (feature grid — 4-column CSS grid on desktop, 1-col mobile)
      FeatureCard × 4 (varying sizes with col-span)
```

## Section Header

### H2
- font-size: clamp(1.875rem, 3vw, 2.5rem)
- font-weight: 600
- line-height: 1.2
- letter-spacing: -0.025em
- color: var(--text-main)
- margin-bottom: 0.75rem

### Description paragraph
- font-size: 1rem
- color: var(--text-soft)
- max-width: 38rem
- line-height: 1.6

## Feature Cards — 4-column grid

### Card 1: LLMs.txt & MCP (col-span-2, large)
- **Tag:** "LLMs.txt & MCP" (mono font, small, green/brand colored)
- **Title:** "Built for both people and AI"
- **Body:** "Ensure your product shows up in the AI workflows users already rely on. We support llms.txt, MCP, and whatever comes next."
- Has a visual illustration area (showing a code/terminal mockup)
- CTA: "Copy page" button

### Card 2: agent (col-span-2, large)
- **Tag:** "agent" (mono font)
- **Title:** "Self-updating knowledge management"
- **Body:** "Draft, edit, and maintain content with a context-aware agent. Move faster and more consistently without the documentation debt."
- Has an illustration showing an agent/editor UI

### Card 3: Assistant (col-span-2 or 4, wide)
- **Tag:** "Assistant" (mono font)
- **Title:** "Intelligent assistance for your users"
- **Body:** "Turn every documentation visit into a guided conversation. Your AI assistant understands context and delivers what users need."
- Has a chat/assistant UI illustration

### Card 4: Enterprise (full-width or col-span-2)
- **Tag:** "Enterprise-reinvention"
- **Title:** "Bring intelligence to enterprise knowledge"
- **Body:** "Modernize without the rebuild with enterprise-grade professional service & security."
- **CTA:** "Explore for enterprise" with arrow icon

## Feature Card Styles

### Card container
- background: var(--background-soft)
- border: 1px solid var(--border-sub)
- border-radius: 1rem
- padding: 1.5rem
- overflow: hidden
- transition: border-color 0.2s ease

### Card hover
- border-color: var(--border-surface) or slightly brighter

### Tag (mono label)
- font-family: var(--font-mono)
- font-size: 0.75rem
- font-weight: 500
- color: var(--brand)
- background: var(--brand-light)
- padding: 0.25rem 0.5rem
- border-radius: 0.375rem
- display: inline-block
- margin-bottom: 0.75rem

### Card title
- font-size: 1.125rem
- font-weight: 600
- color: var(--text-main)
- margin-bottom: 0.5rem
- line-height: 1.3

### Card body
- font-size: 0.875rem
- color: var(--text-soft)
- line-height: 1.6

## Grid Layout
- Desktop: `display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem`
- Cards 1 and 2: each `grid-column: span 2`
- Card 3: `grid-column: span 4` (full width) or `span 2`
- Card 4: `grid-column: span 2` or `span 4`
- Mobile: single column stack

## Text Content (verbatim)
Section heading: "Built for the intelligence age"
Section body: "Integrate AI into every part of your docs lifecycle. Woven into how your knowledge is written, maintained, and understood by both users and LLMs."

Card 1 tag: "LLMs.txt & MCP"
Card 1 title: "Built for both people and AI"
Card 1 body: "Ensure your product shows up in the AI workflows users already rely on. We support llms.txt, MCP, and whatever comes next."

Card 2 tag: "agent"
Card 2 title: "Self-updating knowledge management"
Card 2 body: "Draft, edit, and maintain content with a context-aware agent. Move faster and more consistently without the documentation debt."

Card 3 tag: "Assistant"
Card 3 title: "Intelligent assistance for your users"
Card 3 body: "Turn every documentation visit into a guided conversation. Your AI assistant understands context and delivers what users need."

Card 4 tag: "Enterprise-reinvention"
Card 4 title: "Bring intelligence to enterprise knowledge"
Card 4 body: "Modernize without the rebuild with enterprise-grade professional service & security."
Card 4 CTA: "Explore for enterprise"

## Responsive Behavior
- **Desktop:** 4-column grid, cards span 2 columns each
- **Tablet (768px):** 2-column grid
- **Mobile:** 1-column stack
