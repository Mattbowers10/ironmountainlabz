# Mintlify.com Behaviors

## Scroll Behaviors
- **Navbar**: Likely shrinks/gains background blur after scrolling ~50px. Initial state: transparent/minimal. Scrolled state: background-main with border-bottom.
- **Hero background gradient**: Static, positioned behind hero content with `top: -10rem` offset (mobile: `-5rem`), uses `mask: linear-gradient(#000 0%, rgba(0,0,0,0.99) 18.5%, ... transparent 100%)` to fade out.
- **Viewport animations**: Sections likely fade/slide in as they enter viewport (IntersectionObserver).

## Click-driven Behaviors
- **Navbar dropdowns**: Hovering/clicking nav items opens mega-menu dropdowns
- **Customer Stories Carousel**: Previous/Next arrow buttons cycle through story cards
- **Theme toggle**: Switches between light/dark mode, stores in localStorage

## Hover States
- Nav links: subtle opacity or color change
- CTA buttons: background color shift with transition
- Customer story cards: slight elevation or border highlight
- Logo items: opacity change

## Responsive Behavior
- **Desktop (1440px)**: Full nav, 3–4 column feature grid, side-by-side layouts
- **Tablet (768px)**: Hamburger menu, 2-column grids
- **Mobile (390px)**: Single column, stacked layout, smaller text

## Animations
- Hero: Fade in on load
- Feature cards: staggered entrance animation (likely)
- Customer logos: possible marquee scroll
- No video or Lottie confirmed (no video src URLs found)

## Smooth Scroll
- No Lenis or Locomotive Scroll detected. Standard browser scroll.
