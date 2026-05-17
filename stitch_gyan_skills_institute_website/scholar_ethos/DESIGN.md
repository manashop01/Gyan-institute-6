---
name: Scholar Ethos
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#434750'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#737781'
  outline-variant: '#c3c6d2'
  surface-tint: '#325ea0'
  primary: '#002856'
  on-primary: '#ffffff'
  primary-container: '#003e7e'
  on-primary-container: '#82abf2'
  inverse-primary: '#a9c7ff'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#262a2c'
  on-tertiary: '#ffffff'
  tertiary-container: '#3c4042'
  on-tertiary-container: '#a8abae'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#a9c7ff'
  on-primary-fixed: '#001b3d'
  on-primary-fixed-variant: '#114686'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#e0e3e6'
  tertiary-fixed-dim: '#c3c7ca'
  on-tertiary-fixed: '#181c1e'
  on-tertiary-fixed-variant: '#43474a'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  h1:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  h3:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-bold:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  caption:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-xs: 4px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
  stack-xl: 80px
---

## Brand & Style

The brand personality for GYAN Institute is rooted in **Academic Excellence, Prestige, and Trust**. This design system bridges the gap between traditional educational values and a modern digital experience. It is designed to appeal to students, parents, and educators who seek a reliable and forward-thinking institution.

The visual style follows a **Modern Corporate** approach with a focus on high-clarity typography and structured layouts. It utilizes generous whitespace to signify clarity of thought and institutional organization. The interface avoids unnecessary decorative elements, opting instead for functional elegance that reinforces the professional and authoritative nature of the institute.

## Colors

This design system utilizes a palette derived from the institute's heritage colors to create a sense of stability and achievement.

*   **Primary (Deep Blue):** Used for core branding, navigation backgrounds, and primary actions. It represents intelligence and authority.
*   **Secondary (Gold):** Used sparingly as an accent for call-to-actions, highlights, and achievement markers. It evokes success and quality.
*   **Tertiary (Off-White/Blue-Grey):** A soft background color used to differentiate sections without the harshness of pure white.
*   **Neutral:** A deep charcoal is used for text to ensure maximum readability and accessibility, while lighter greys are reserved for borders and secondary metadata.

## Typography

The typography is built around **Manrope**, a modern sans-serif that balances geometric shapes with humanistic touches. It was chosen for its excellent legibility in both large-scale headlines and dense academic text.

Headlines use a heavy weight and tight letter-spacing to command attention and project confidence. Body text is optimized with a generous line height (1.6) to reduce cognitive load during long reading sessions. Labels and small caps are used for organizational metadata, providing a clear hierarchy that guides the user through complex information.

## Layout & Spacing

This design system employs a **Fixed-Fluid Hybrid Grid**. Content is housed within a centered container with a maximum width of 1280px. For wider viewports, the margins expand dynamically, while on smaller screens, the layout scales down to a 4-column structure.

A rigorous 8px baseline grid ensures vertical rhythm. Spacing is used to group related academic content (e.g., course details, faculty bios) into distinct visual clusters. Large vertical gaps (stack-xl) are used between major sections to provide "breathing room" and emphasize the premium, modern aesthetic.

## Elevation & Depth

Visual hierarchy is primarily achieved through **Tonal Layers** and **Low-Contrast Outlines**. Instead of heavy drop shadows, the system uses subtle shifts in background color to define depth.

*   **Surface Level 0:** The main page background (White or Tertiary Blue-Grey).
*   **Surface Level 1:** Cards and containers use a subtle 1px border (#E5E9F0) to define boundaries.
*   **Active Elevation:** Only interactive elements like primary cards or buttons receive a soft, ambient shadow (10% opacity of the Primary Blue) upon hover to indicate clickability.

This flat-but-layered approach keeps the UI feeling lightweight and contemporary, avoiding the "cluttered" feel often found in older academic portals.

## Shapes

The shape language is **Rounded (0.5rem / 8px)**. This specific radius is applied to buttons, input fields, and cards.

This choice serves a dual purpose: it softens the "institutional" feel to make the experience more approachable for students, while the relatively small radius (compared to pill shapes) maintains a structured, professional appearance. Secondary elements like "Tag" chips may use a higher roundedness to differentiate them from primary action buttons.

## Components

### Buttons
*   **Primary:** Solid Deep Blue background with White text. High-contrast Gold borders are used for hover states.
*   **Secondary:** White background with Deep Blue text and a 1px Blue border.
*   **Ghost:** Transparent background with Blue or Gold text for tertiary actions.

### Input Fields
Inputs feature a subtle light-grey background and a 1px border. On focus, the border transitions to Deep Blue with a 2px thickness. Labels are always positioned above the field in the `label-bold` style.

### Cards
Academic cards (for courses or announcements) use Surface Level 1 styling. They feature a Gold top-accent border (3px) to signify "Featured" or "Important" content.

### Chips & Badges
Small, rounded containers used for "New," "Enrolling," or "Closed" statuses. These use high-contrast combinations (e.g., Gold background with Navy text) to catch the eye without disrupting the layout.

### Lists
Instructional lists use the Secondary Gold color for bullet points or icons to lead the eye through the information.