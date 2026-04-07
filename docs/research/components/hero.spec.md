# Hero Section Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Interaction model:** Static

## DOM Structure
```
<section> (relative isolate, overflow-hidden, pb-0, pt-24 or pt-32)
  <div class="bg-image-hero"> (absolute background with gradient mask)
  <div> (container, flex flex-col items-center text-center, px-6, max-w-5xl mx-auto)
    <h1> "The Intelligent Knowledge Platform"
    <p> "Helping teams create and maintain world-class documentation built for both humans and AI"
    <a href="/start"> "Start now" (primary CTA button)
  <div> (hero image container, max-w-[67.5rem], w-full, mx-auto, mt-12)
    <img src="/images/hero-image-light.webp" (light mode)
    <img src="/images/hero-image-dark.webp" (dark mode, hidden in light)
```

## Computed Styles

### Section container
- position: relative
- isolation: isolate
- padding-top: 7rem (desktop), 5rem (mobile)
- padding-bottom: 0
- overflow: hidden

### Background element (.bg-image-hero)
- position: absolute
- top: -10rem (mobile: -5rem)
- left: 0
- right: 0
- width: 100%
- height: 100%
- z-index: -1
- background-image: url(/images/bg-light.webp) in light, url(/images/bg-dark.webp) in dark
- background-position: center
- background-repeat: no-repeat
- background-size: cover
- mask-image: linear-gradient(#000 0%, rgba(0,0,0,0.99) 18.5%, ..., transparent 100%)

### Hero text container
- max-width: 56rem (896px)
- margin: 0 auto
- display: flex
- flex-direction: column
- align-items: center
- text-align: center
- padding: 0 1.5rem

### H1 — "The Intelligent Knowledge Platform"
- font-size: clamp(2.5rem, 5vw, 4rem) — approximately 56-64px at desktop
- font-weight: 600
- line-height: 1.1 (115%)
- letter-spacing: -0.025em
- color: var(--text-main)
- margin-bottom: 1.25rem

### Subtitle paragraph
- font-size: 1.125rem (18px)
- line-height: 1.625
- color: var(--text-soft)
- max-width: 36rem
- margin-bottom: 2rem

### CTA "Start now" button
- display: inline-flex
- align-items: center
- gap: 0.5rem
- background-color: var(--brand) — #18e299 in dark, #0c8c5e in light
- color: #09090b (always dark text on green)
- font-size: 0.9375rem
- font-weight: 500
- padding: 0.625rem 1.25rem
- border-radius: 0.5rem
- hover: background slightly darker, transform scale(1.01)
- transition: all 0.15s ease

### Hero image container
- max-width: 67.5rem (1080px)
- width: 100%
- margin: 3rem auto 0
- border-radius: 1.5rem 1.5rem 0 0
- overflow: hidden
- border: 1px solid var(--border-sub)

### Hero image
- width: 100%
- height: auto
- display: block
- object-fit: cover

## Assets
- Light hero: `public/images/hero-image-light.webp`
- Dark hero: `public/images/hero-image-dark.webp`
- Background light: `public/images/bg-light.webp`  (CSS only, used in globals.css .bg-image-hero)
- Background dark: `public/images/bg-dark.webp` (CSS only)

## Text Content (verbatim)
- Heading: "The Intelligent Knowledge Platform"
- Subheading: "Helping teams create and maintain world-class documentation built for both humans and AI"
- CTA: "Start now"

## Responsive Behavior
- **Desktop (1440px):** h1 ~60px, max-w hero image 1080px, pt-32
- **Mobile (390px):** h1 ~36px, full-width image, pt-20
