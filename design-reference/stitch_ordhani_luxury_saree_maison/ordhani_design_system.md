---
name: "ORDHANI — Quiet Luxury Editorial"
description: "An editorial luxury fashion house design system for ORDHANI, pairing warm ivory archival surfaces, deep burgundy authority, and high-contrast Didone typography."
---

## Overview

ORDHANI ("THE HOUSE OF INDIAN SAREES" — *Heritage, Woven Into Elegance*) embodies quiet luxury, Indian textile craftsmanship, and the restrained visual authority of European couture houses. Designed for discerning international and Indian collectors, the interface treats every saree as a museum-grade heirloom rather than a commodity.

The aesthetic rejects crowded marketplace conventions—no heavy drop shadows, no rounded-card overload, no loud promotional badges, and no excessive gold ornamentation. Instead, it relies on generous warm ivory negative space, crisp zero-radius editorial photography, delicate 1px hairline dividers, and commanding high-contrast serif typography.

## Colors

The palette is anchored by the house's five signature hues, preserved verbatim and paired with high-contrast archival neutrals and accessible surface-text pairs.

- **Warm Ivory (`#F8F3EA`):** The primary canvas ground, evoking handwoven raw silk and archival paper.
- **Deep Espresso (`#251C19`):** Primary ink for typography, offering warmer authority than pure black.
- **Primary Burgundy (`#481725`):** Reserved for decisive brand moments, primary CTAs, newsletter backdrop, and active states.
- **Antique Gold (`#B59660`):** Used with extreme restraint for hairline rules, subtle active indicators, and editorial accents—never as a heavy fill behind light text.
- **Royal Emerald (`#174638`):** Secondary house accent for heritage highlights and selected collection moments.

```yaml
colors:
  burgundy: "#481725"
  antique-gold: "#B59660"
  warm-ivory: "#F8F3EA"
  deep-espresso: "#251C19"
  royal-emerald: "#174638"
  primary: "#481725"
  on-primary: "#F8F3EA"
  primary-container: "#FFECEE"
  on-primary-container: "#380A19"
  secondary: "#174638"
  on-secondary: "#F8F3EA"
  surface: "#F8F3EA"
  on-surface: "#251C19"
  surface-container-low: "#F3ECE0"
  surface-container: "#EDE4D5"
  surface-container-high: "#E5DAC8"
  on-surface-variant: "#504441"
  outline: "#827470"
  outline-variant: "#D4C3BE"
  success: "#174638"
  on-success: "#F8F3EA"
  warning: "#8F7340"
  on-warning: "#070707"
  error: "#93000A"
  on-error: "#FFFFFF"
```

## Typography

A high-contrast Didone serif (**Libre Bodoni**) commands attention across editorial headlines, collection titles, and the spaced uppercase **ORDHANI** wordmark. A clean, modern geometric sans-serif (**Alata**) handles navigation links, product metadata, pricing, and body copy with crisp legibility.

All currency figures and quantities use `tabular-nums`. Every display and headline level above 32px includes a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Libre Bodoni"
    fontSize: 64px
    fontWeight: 400
    lineHeight: 70px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Libre Bodoni"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Libre Bodoni"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 54px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Libre Bodoni"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Libre Bodoni"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Libre Bodoni"
    fontSize: 26px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Libre Bodoni"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Libre Bodoni"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Alata"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0.2px
  title-md:
    fontFamily: "Alata"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.4px
  body-lg:
    fontFamily: "Alata"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0.2px
  body-md:
    fontFamily: "Alata"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Alata"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 1.8px
  label-md:
    fontFamily: "Alata"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 1.6px
  label-sm:
    fontFamily: "Alata"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 1.4px
```

## Layout & Spacing

The desktop experience uses a centered editorial container (`max-width: 1360px`) with generous horizontal page margins (`48px` on desktop, `20px` on mobile) and expansive vertical section rhythm (`96px`–`128px` between major chapters on desktop, `56px` on mobile). Full-bleed hero and campaign bands break out edge-to-edge while preserving aligned inner text rails.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 72px
  section-lg: 96px
  page-margin: 20px
  page-margin-desktop: 48px
```

## Elevation & Depth

ORDHANI uses a **shadowless matte archival sheet** approach. Depth is created exclusively through:
1. Tonal ground shifts (`surface` `#F8F3EA` stepping to `surface-container-low` `#F3ECE0` or `primary` `#481725`).
2. Delicate `1px` hairline borders (`outline-variant` `#D4C3BE`).
3. Subtle scrims on full-bleed photography where white or ivory typography overlays fabric textures.

Drop shadows, elevated floating cards, and backdrop-blur glassmorphism are intentionally excluded.

## Shapes

All photography, product cards, editorial plates, form inputs, and primary buttons use **crisp zero-radius (`0px`) rectilinear edges**, reinforcing an architectural, gallery-grade aesthetic. Circular geometry (`9999px`) is reserved strictly for color swatch dots and small icon hit targets.

```yaml
rounded:
  none: 0px
  DEFAULT: 0px
  sm: 2px
  full: 9999px
```

## Motion & Micro-interaction

Motion is slow, deliberate, and restrained—reminiscent of heavy silk settling. Interactive hover states respond crisply; image reveals and drawer transitions decelerate smoothly without bounce or overshoot.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 0.1, 0.25, 1)
  image-reveal:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Poetic, assured, unhurried, and deeply respectful of Indian weaving heritage. Never salesy, urgent, or discount-driven.
- **Capitalisation:** Editorial headlines and uppercase navigation/CTA labels use wide letter-spacing (`tracking-widest` / `label-lg`). Product names use Title Case. Body descriptions use sentence case.
- **Currency & Numbers:** Always format INR with the rupee symbol and Indian comma grouping (`₹12,999`, `₹32,999`) with `tabular-nums`.
- **Action Labels:** Refined and purposeful (`EXPLORE COLLECTION`, `DISCOVER OUR STORY`, `ADD TO BAG`, `BUY NOW`, `PROCEED TO CHECKOUT`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Drawer** → `@components/drawer.html` — `drawer-left`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **DO** use crisp `0px` corners on all saree photography, cards, buttons, and inputs.
- **DO** give product imagery generous `3:4` or `4:5` portrait proportions and ample ivory breathing room.
- **DO** pair `primary` (`#481725`) with `on-primary` (`#F8F3EA`) and `surface` (`#F8F3EA`) with `on-surface` (`#251C19`).
- **DON'T** use drop shadows, rounded-card overload (`rounded-xl`/`rounded-2xl`), or marketplace discount badges ("50% OFF", "HOT").
- **DON'T** use gradients on buttons or text, and never use Antique Gold (`#B59660`) as a text color on Warm Ivory (`#F8F3EA`).
