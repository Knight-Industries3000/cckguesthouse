---
name: The CCK Boutique System
colors:
  surface: '#fbf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fbf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae8e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#4d4635'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0f0'
  outline: '#7f7663'
  outline-variant: '#d0c5af'
  surface-tint: '#735c00'
  primary: '#735c00'
  on-primary: '#ffffff'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#e9c349'
  secondary: '#5f5e5a'
  on-secondary: '#ffffff'
  secondary-container: '#e5e2dc'
  on-secondary-container: '#656460'
  tertiary: '#5e5f54'
  on-tertiary: '#ffffff'
  tertiary-container: '#b3b4a6'
  on-tertiary-container: '#44463c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e5e2dc'
  secondary-fixed-dim: '#c9c6c1'
  on-secondary-fixed: '#1c1c18'
  on-secondary-fixed-variant: '#474743'
  tertiary-fixed: '#e3e3d5'
  tertiary-fixed-dim: '#c7c7ba'
  on-tertiary-fixed: '#1b1c14'
  on-tertiary-fixed-variant: '#46483d'
  background: '#fbf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.08em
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
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style

The design system is centered on the concept of "Curated Serenity." It balances the heritage of a boutique guesthouse with the seamless functionality of modern luxury. The visual language is a blend of **Minimalism** and **Glassmorphism**, emphasizing high-quality negative space and realistic depth to evoke a sense of physical space and comfort.

The target audience consists of discerning travelers seeking an artisanal, quiet luxury experience. The UI must feel handcrafted rather than mass-produced, achieved through deliberate typographic pacing, subtle motion, and a warm, inviting color palette that mimics natural morning light in a premium suite.

## Colors

This design system utilizes a high-contrast, warm-neutral palette to establish luxury:

- **Champagne Gold (#D4AF37):** Used sparingly for primary actions, subtle borders, and brand iconography to denote premium status.
- **Royal White & Ivory:** The foundation of the UI. Backgrounds use "Warm Off-White" (#F9F6F0) to reduce eye strain and feel more organic than pure digital white.
- **Charcoal Text (#333333):** Provides deep, accessible contrast for body copy and navigation, ensuring legibility against the light background.
- **Translucency:** Glassmorphism layers utilize `glass_white` with a high backdrop-blur (20px-30px) to simulate frosted glass partitions common in high-end architecture.

## Typography

The typographic hierarchy relies on the tension between the expressive, high-contrast strokes of **Playfair Display** and the utilitarian precision of **Inter**.

- **Headlines:** Always set in Playfair Display. Large display titles should use a slight negative letter-spacing to feel more "editorial."
- **Body Text:** Inter is used for all functional and descriptive text to ensure maximum readability during the booking process.
- **Labels & Navigation:** Use Inter Bold at smaller sizes with increased letter-spacing and uppercase styling to provide a modern, navigational feel that contrasts with the classical headlines.

## Layout & Spacing

This design system follows a **Fixed Grid** approach for desktop environments to maintain an editorial, magazine-like feel, while transitioning to a fluid model for mobile devices.

- **Desktop:** A 12-column grid with a maximum width of 1280px. Gutters are kept wide (24px) to ensure elements have significant breathing room.
- **Mobile:** A 4-column fluid grid with 20px side margins. 
- **Rhythm:** All vertical spacing must be a multiple of 8px. Large sections (e.g., Room listings vs. Gallery) should be separated by a minimum of 80px - 120px on desktop to emphasize the "unhurried" luxury experience.

## Elevation & Depth

Hierarchy is established through **Ambient Shadows** and **Backdrop Blurs** rather than heavy color fills.

1.  **Level 0 (Base):** Warm off-white surface.
2.  **Level 1 (Cards):** Subtle 1px border in #D4AF37 (at 10% opacity) with a very soft, diffused shadow: `box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04)`.
3.  **Level 2 (Floating Elements):** Used for search bars and navigation headers. These utilize **Glassmorphism**—a semi-transparent white background with a `backdrop-filter: blur(20px)` and a slightly more pronounced shadow to indicate they sit above the content.
4.  **Interactions:** Upon hover, cards should lift slightly (translate -4px) and the shadow should become deeper and more diffused.

## Shapes

The shape language is "Rounded Professional." This design system uses a base radius of **12px - 16px** for most container elements to soften the interface and make it feel more approachable and modern.

- **Standard Components:** Buttons and input fields use an 8px radius for a crisper, more functional look.
- **Containers:** Room cards and image containers use a 16px radius.
- **Feature Elements:** Occasional use of "Pill-shaped" tags for status indicators (e.g., "Available") to provide visual variety against the structured grid.

## Components

### Elegant Room Cards
Cards feature a high-aspect-ratio image with a 16px corner radius. The typography overlay or bottom-docked info block should use a glassmorphism treatment. Price points are highlighted in Playfair Display.

### Floating Search Bar
The primary booking engine is a floating horizontal bar. It uses a frosted glass background, a subtle Champagne Gold border, and 12px rounded corners. Input fields inside the bar are separated by thin 1px dividers rather than individual boxes.

### High-End Buttons
- **Primary:** Champagne Gold background with White text. Hover state involves a subtle darkening of the gold and a slight expansion of the soft shadow.
- **Secondary:** Transparent background with a 1px Champagne Gold border.
- **Interaction:** All transitions must be smooth (300ms, ease-in-out).

### Refined Input Fields
Inputs use a "floating label" style. The bottom border is the primary visual anchor. When focused, the border transitions from Charcoal (20% opacity) to solid Champagne Gold.

### Availability Calendar
A clean, minimalist grid with plenty of whitespace. Selected dates are marked with a Champagne Gold circle, while unavailable dates are rendered in a light ivory strike-through.