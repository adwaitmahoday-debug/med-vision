---
name: MadLens Design System
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#006e2f'
  on-secondary: '#ffffff'
  secondary-container: '#6bff8f'
  on-secondary-container: '#007432'
  tertiary: '#005a82'
  on-tertiary: '#ffffff'
  tertiary-container: '#0074a6'
  on-tertiary-container: '#e4f2ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#6bff8f'
  secondary-fixed-dim: '#4ae176'
  on-secondary-fixed: '#002109'
  on-secondary-fixed-variant: '#005321'
  tertiary-fixed: '#c9e6ff'
  tertiary-fixed-dim: '#89ceff'
  on-tertiary-fixed: '#001e2f'
  on-tertiary-fixed-variant: '#004c6e'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-md:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.02em
  mono-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style
The design system is engineered for a premium healthcare SaaS environment, prioritizing clarity, clinical precision, and a forward-leaning technological edge. It draws inspiration from the utility of developer tools and the polished, human-centric aesthetic of high-end wellness platforms.

The style is a synthesis of **Modern Minimalism** and **Functional Glassmorphism**. It utilizes expansive white space, high-quality typography, and subtle optical effects to create an interface that feels both "invisible" and high-performance. The goal is to evoke a sense of absolute reliability and advanced intelligence, reducing cognitive load for healthcare professionals while maintaining a premium, "built-to-last" feel.

## Colors
The palette is rooted in medical professionalism, using a crisp, high-value background to ensure data legibility.

- **Primary (Blue):** Used for primary actions, active states, and brand-critical identifiers. It conveys trust and technical stability.
- **Success (Green):** Reserved for positive clinical outcomes, system health, and completed statuses.
- **Surface & Borders:** Surfaces are pure white, strictly separated by low-contrast borders. Avoid heavy shadows for separation; rely on the #E2E8F0 stroke to maintain a "Stripe-like" structural clarity.
- **Accents:** Subtle mesh gradients combining the primary blue and tertiary cyan (#0EA5E9) should be used as background textures for high-level dashboard summaries or marketing-adjacent surfaces within the app.

## Typography
This design system employs a "tight-heaviness" for headlines to mimic the precision of modern high-performance tools.

- **Headlines:** Use Inter with negative letter-spacing (-0.02em to -0.03em) to create a compact, authoritative visual block.
- **Body:** Standard Inter with generous line height for maximum readability of patient data and reports.
- **Labels & Data:** Geist (or a similar technical sans) is used for metadata, status labels, and small UI elements to provide a "developer-tool" nuance, signaling accuracy and data-density.

## Layout & Spacing
The layout follows a **Hybrid Fluid Grid** model. Large dashboard views stretch to fill width, while focused clinical records use a centered, fixed-width column to prevent eye strain.

- **System:** 8px base grid, with 4px increments for micro-adjustments.
- **Desktop:** 12-column grid with 24px gutters.
- **Mobile:** 4-column grid with 16px margins. 
- **Philosophy:** Use "Whitespace as a Grouping Tool." Elements belonging to the same medical record should be tightly coupled (8-12px), while distinct modules should be separated by significantly larger gaps (40-64px) to emphasize the "clean" aesthetic.

## Elevation & Depth
Depth is achieved through layering and sophisticated light modeling rather than traditional shadows.

- **Stacking:** Use a three-tier system: Background (#F8FAFC), Card/Surface (White), and Pop-over (Glassmorphic).
- **Shadows:** Use multi-layered, very low-opacity shadows. A "Resting" shadow should consist of a 2px Y-offset with 4px blur at 2% opacity, stacked with a 10px Y-offset/20px blur at 4% opacity. 
- **Glassmorphism:** Reserved for global navigation bars and modal overlays. Apply a 12px backdrop-blur with 70% opacity white fill. This creates a "frosted" look that keeps the user grounded in their previous context.

## Shapes
The shape language is exceptionally soft to contrast the clinical "coldness" of medical software. 

- **Primary Radius:** 24px (rounded-xl) is the standard for cards and main action buttons.
- **Micro Radius:** 8px for checkboxes, input fields, and small tags.
- **Nested Corners:** When a button is inside a card, the inner radius must be smaller (e.g., 12px) than the outer radius (24px) to maintain concentric visual harmony.

## Components
- **Buttons:** Primary buttons use a solid #2563EB fill with white text. High-radius (24px+). Use a subtle top-light inner shadow (1px white at 20% opacity) to create a "tactile premium" feel.
- **Cards:** White background, 1px border (#E2E8F0), 24px corner radius. No shadow at rest; shift to a soft multi-layered shadow on hover.
- **Inputs:** Minimalist style. No background fill (transparent), 1px border. On focus, the border transitions to Primary Blue with a 4px soft outer glow (bloom).
- **Chips/Status:** Use a "Pill" shape (fully rounded). Success states use a light green tint background (#DCFCE7) with dark green text (#166534).
- **Data Tables:** Remove all vertical grid lines. Use horizontal lines only in #F1F5F9. The header row should use `label-md` typography.
- **Progress Indicators:** Use smooth, eased transitions. Circular loaders should be thin-stroke (2px) to match the minimalist aesthetic.