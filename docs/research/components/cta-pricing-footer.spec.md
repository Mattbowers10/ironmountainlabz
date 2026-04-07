# CTA + Pricing + Footer Specification

## Overview
- **Target files:**
  - `src/components/CtaSection.tsx`
  - `src/components/PricingPreview.tsx`
  - `src/components/Footer.tsx`
- **Interaction model:** Static

---

## 1. CTA Section — "Make documentation your winning advantage"

### DOM Structure
```
<section> (py-24 px-6, text-center, bg-background-soft or gradient)
  <div> (max-w-2xl mx-auto)
    <h2> "Make documentation your winning advantage"
    <p> "Join the leaders of tomorrow to future proof your documentation today."
    <div> (button group)
      <a href="/start"> "Get started for free" (primary, green)
      <a href="/demo"> "Get a demo" (secondary, outlined)
```

### Styles
- Section background: subtle gradient or bg-background-soft, py-24
- H2: font-size clamp(1.875rem, 3vw, 2.5rem), font-weight 600, color var(--text-main), mb-4
- Description: font-size 1rem, color var(--text-soft), mb-8
- Primary button: bg-brand, color dark text, px-5 py-2.5, rounded-lg, font-weight 500
- Secondary button: border border-border-solid, bg-transparent, color var(--text-main), px-5 py-2.5, rounded-lg
- Button gap: 0.75rem

---

## 2. Pricing Preview — "Pricing on your terms"

### DOM Structure
```
<section> (py-24 px-6)
  <div> (max-w-[1200px] mx-auto)
    <div> (header row)
      <div>
        <h2> "Pricing on your terms"
        <p> "Pick the plan that works best for you"
      <a href="/pricing"> "Pricing details" with arrow
    <div> (3-column pricing grid)
      PricingCard: Hobby ($0)
      PricingCard: Pro ($250/month) [Popular]
      PricingCard: Enterprise (Contact)
```

### Pricing Tiers

#### Hobby — $0/month
Features: Full platform, Custom domain, Web editor, API playground, Custom components, LLM optimizations
CTA: "Get started"

#### Pro — $250/month [Popular badge]
Features: Everything in Hobby, Invite team members (up to 5), AI Assistant, Preview deployments, Password protection, Styling checks
CTA: "Try for free"
Note: "Save up to 15% with annual billing"

#### Enterprise — Contact for pricing
Features: Everything in Pro, Custom authentication, 99.99% uptime SLA, User permissions, Support SLA, SSO login, Unlimited members
CTA: "Contact us"

### Pricing Card Styles
- background: var(--background-soft)
- border: 1px solid var(--border-sub)
- border-radius: 1rem
- padding: 1.5rem

### Popular card
- border-color: var(--brand)
- "Popular" badge: bg-brand/10, color var(--brand), font-size 0.75rem, border-radius 999px, px-2.5 py-0.5

### Price display
- font-size: 2.25rem, font-weight: 700, color: var(--text-main)
- Per month label: font-size 0.875rem, color: var(--text-soft)

### Feature list
- Each feature: flex items-start gap-2, font-size 0.875rem, color var(--text-soft)
- Checkmark: color var(--brand), 14px

### CTA button in card
- Primary (Pro): bg-brand, dark text
- Others: bg-background-main border border-border-solid, color var(--text-main)
- width: 100%, border-radius 0.5rem, py-2 font-weight 500

---

## 3. Start Building CTA

### Text
- "Start building"
- "Deploy your documentation in minutes"
- "Quickstart" link

### Styles
- Small section, centered, subtle
- Link styled as button or underlined text

---

## 4. Footer

### DOM Structure
```
<footer> (bg-background-main, border-top border-border-soft, pt-12 pb-8 px-6)
  <div> (max-w-[1200px] mx-auto)
    <div> (top row: logo + social icons)
    <div> (5-column link grid)
      Column: explore (Startups, Enterprise, Switch, OSS Program)
      Column: resources (Customers, Blog, Pricing, Guides, Feature Requests, Library, Atlas)
      Column: documentation (Getting Started, API Reference, Components, Changelog)
      Column: company (Careers, Wall of Love)
      Column: legal (Privacy Policy, Responsible Disclosure, Terms Of Service, Security, DSR/DSAR)
    <div> (bottom row: status + copyright)
      <span> "● All systems normal" (green dot)
      <span> "© 2026 Mintlify, Inc."
```

### Footer Styles
- border-top: 1px solid var(--border-soft)
- padding-top: 3rem
- padding-bottom: 2rem

### Column header
- font-size: 0.75rem
- font-weight: 600
- letter-spacing: 0.1em
- text-transform: uppercase
- color: var(--text-sub)
- margin-bottom: 0.75rem

### Footer link
- font-size: 0.875rem
- color: var(--text-soft)
- hover: color var(--text-main)
- transition: 0.15s ease

### Social icons (LinkedIn, Twitter/X, GitHub)
- SVG size: 18px
- color: var(--text-sub)
- hover: color var(--text-main)
- gap: 1rem

### Status indicator
- "● All systems normal"
- Green dot (●): color #18e299
- Text: font-size 0.8125rem, color var(--text-soft)

### Copyright
- font-size: 0.8125rem
- color: var(--text-sub)

## Responsive Behavior
- Desktop: 5-column footer grid
- Tablet: 3-column grid
- Mobile: 2-column grid, stacked bottom row
