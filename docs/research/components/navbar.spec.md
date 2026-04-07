# Navbar Specification

## Overview
- **Target file:** `src/components/Navbar.tsx`
- **Interaction model:** Scroll-driven (transparent → frosted glass) + click-driven dropdowns

## DOM Structure
```
<header> (fixed top, full-width, z-50)
  <nav> (max-w-[1200px] mx-auto px-6 flex items-center justify-between h-16)
    <div> (left: logo + nav links)
      <a href="/"> (logo: MintlifyLogo SVG + "Mintlify" text)
      <div> (nav link groups, hidden on mobile)
        NavDropdown: "Resources"
        NavDropdown: "Use cases"
        NavDropdown: "Documentation"
        <a href="/customers">Customers</a>
        <a href="/blog">Blog</a>
        <a href="/pricing">Pricing</a>
    <div> (right: CTA buttons + theme toggle)
      <a href="/sales">Contact sales</a>
      <a href="/start">Start for free</a> (primary button)
      ThemeToggle
      <button> (mobile hamburger, hidden on desktop)
```

## Computed Styles

### Header — initial state (scroll = 0)
- position: fixed
- top: 0
- left: 0
- right: 0
- z-index: 50
- background-color: transparent
- border-bottom: 1px solid transparent
- transition: background-color 0.2s ease, border-color 0.2s ease, backdrop-filter 0.2s ease

### Header — scrolled state (scroll > 50px)
- background-color: rgba(10, 11, 13, 0.8) in dark / rgba(255,255,255,0.8) in light
- backdrop-filter: blur(12px)
- border-bottom: 1px solid var(--border-soft)

### Nav container
- max-width: 1200px
- margin: 0 auto
- padding: 0 1.5rem
- display: flex
- align-items: center
- justify-content: space-between
- height: 4rem (64px)

### Logo
- display: flex
- align-items: center
- gap: 0.5rem
- font-size: 1.0625rem
- font-weight: 600
- color: var(--text-main)
- SVG size: 24px × 24px

### Nav links
- display: flex
- align-items: center
- gap: 0.25rem
- font-size: 0.875rem
- color: var(--text-soft)
- padding: 0.375rem 0.75rem

### Nav link hover
- color: var(--text-main)
- transition: color 0.15s ease

### CTA "Contact sales"
- font-size: 0.875rem
- color: var(--text-soft)
- padding: 0.375rem 0.75rem
- hover: color: var(--text-main)

### CTA "Start for free" (primary)
- font-size: 0.875rem
- font-weight: 500
- background-color: var(--text-main)
- color: var(--text-invert)
- padding: 0.375rem 0.875rem
- border-radius: 0.5rem
- hover: opacity 0.9

## Dropdown Items

### Resources dropdown
Items (label, description, href):
- "Startups" / "Built for fast-moving teams" / /startups
- "Enterprise" / "Scalable for large organizations" / /enterprise
- "Switch" / "Seamless migration tools" / /switch
- "OSS Program" / (no desc) / /oss

### Use cases dropdown
- "Developer Documentation" / "Docs developers (and LLMs) love" / /use-cases/developer-docs
- "Knowledge Base" / "Your team's source of truth" / /use-cases/knowledge-base
- "Help Center" / "Docs that handle support for you" / /use-cases/help-center

### Documentation dropdown
- "Getting Started" / "Deploy in minutes" / /docs/getting-started
- "Components" / "Customizable components library" / /docs/components
- "API Reference" / "Build integrations and custom workflows" / /docs/api
- "Changelog" / "Learn what's new" / /changelog

## Dropdown Styles
- background: var(--background-soft) with border var(--border-sub)
- border-radius: 0.75rem
- box-shadow: 0 4px 24px rgba(0,0,0,0.12)
- padding: 0.5rem
- min-width: 240px
- Each item: padding 0.625rem 0.75rem, border-radius 0.5rem
- Item hover: background var(--background-main)
- Item label: font-size 0.875rem, font-weight 500, color var(--text-main)
- Item description: font-size 0.75rem, color var(--text-soft)

## Responsive Behavior
- **Desktop (768px+):** Full nav visible
- **Mobile (<768px):** Logo + hamburger only, clicking hamburger reveals full mobile menu as overlay

## States & Behaviors

### Scroll-triggered header style
- **Trigger:** window scroll > 50px
- **State A (top):** background transparent, no border, no blur
- **State B (scrolled):** background semi-transparent + blur(12px) + border-bottom
- **Transition:** all 0.2s ease

### Dropdown open
- **Trigger:** hover on nav group (desktop) or click (mobile)
- **Animation:** fade + slight slide down, opacity 0→1, transform translateY(-4px)→0
- **Transition:** 0.15s ease
