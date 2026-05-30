---
name: Digital Clay & Neon
colors:
  surface: '#fef7ff'
  surface-dim: '#dfd7e6'
  surface-bright: '#fef7ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f9f1ff'
  surface-container: '#f3ebfa'
  surface-container-high: '#ede5f4'
  surface-container-highest: '#e7e0ee'
  on-surface: '#1d1a24'
  on-surface-variant: '#4a4455'
  inverse-surface: '#332f3a'
  inverse-on-surface: '#f6eefd'
  outline: '#7b7487'
  outline-variant: '#ccc3d8'
  surface-tint: '#732ee4'
  primary: '#630ed4'
  on-primary: '#ffffff'
  primary-container: '#7c3aed'
  on-primary-container: '#ede0ff'
  inverse-primary: '#d2bbff'
  secondary: '#a7009d'
  on-secondary: '#ffffff'
  secondary-container: '#d100c5'
  on-secondary-container: '#fffbff'
  tertiary: '#005479'
  on-tertiary: '#ffffff'
  tertiary-container: '#006d9c'
  on-tertiary-container: '#cfe9ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#eaddff'
  primary-fixed-dim: '#d2bbff'
  on-primary-fixed: '#25005a'
  on-primary-fixed-variant: '#5a00c6'
  secondary-fixed: '#ffd7f2'
  secondary-fixed-dim: '#ffaced'
  on-secondary-fixed: '#390035'
  on-secondary-fixed-variant: '#83007b'
  tertiary-fixed: '#c9e6ff'
  tertiary-fixed-dim: '#89ceff'
  on-tertiary-fixed: '#001e2f'
  on-tertiary-fixed-variant: '#004c6e'
  background: '#fef7ff'
  on-background: '#1d1a24'
  surface-variant: '#e7e0ee'
typography:
  display-lg:
    fontFamily: Nunito Sans
    fontSize: 64px
    fontWeight: '900'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Nunito Sans
    fontSize: 40px
    fontWeight: '900'
    lineHeight: '1.1'
  headline-xl:
    fontFamily: Nunito Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Nunito Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Nunito Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.4'
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.6'
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding-mobile: 24px
  container-padding-desktop: 80px
  gutter: 32px
  section-gap: 120px
---

## Brand & Style

The design system is built upon the philosophy of **High-Fidelity Claymorphism**, a tactile aesthetic that transforms digital interfaces into a playground of soft, "squishy," and volumetric surfaces. It targets a modern, tech-savvy audience that values premium craftsmanship blended with a playful, optimistic spirit.

The visual style departs from flat design by embracing **Depth and Volume**. Every element is treated as if it were molded from premium matte silicone or high-density clay. This is achieved through multi-layered inner and outer shadows that simulate complex ambient occlusion and directional lighting. The integration of high-energy fluorescent accents (Neon Pink) against a calm, sophisticated tech-focused backdrop creates a "Cyberspace-Handmade" atmosphere.

## Colors

The palette is anchored by a soft **Lavender White (#F4F1FA)** canvas, which provides a neutral, slightly tinted base that makes the claymorphic volumes pop. 

The color strategy uses a dual-accent system:
- **Primary Vivid Purple (#7C3AED):** Represents the technical foundation and sophistication.
- **Fluorescent Pink (#FF10F0):** Used for critical calls-to-action and high-energy highlights, injecting a "neon" soul into the tactile forms.
- **Secondary Accents:** Sky Blue and Emerald Green are reserved for functional states (info/success) or playful variations in decorative elements.

Backgrounds should feature subtle, large-scale **Blobs** with 10% opacity, utilizing the primary and secondary colors to break the rigidity of the grid and enhance the organic feel.

## Typography

Typography in this design system emphasizes friendliness and clarity. 
- **Headlines (Nunito Sans):** Selected for its rounded terminals, which perfectly complement the soft edges of claymorphic shapes. Use heavy weights (800-900) for high-impact displays to match the visual "weight" of the UI components.
- **Body & UI (DM Sans):** A geometric sans-serif that provides a clean, modern contrast to the organic headlines. It ensures high readability for professional content and technical details.
- **Hierarchy:** Maintain generous vertical rhythm. Display type should always feel "chunky" and present, mirroring the physical thickness of the elements.

## Layout & Spacing

The layout utilizes a **Fixed-Max Fluid Grid** (1280px max width) with an 8px base unit. 

- **The Rhythm:** Because claymorphic elements occupy more visual "volume" due to their shadows, spacing must be more generous than in traditional flat systems to prevent the UI from feeling claustrophobic.
- **Grid:** A 12-column grid on desktop with 32px gutters. On mobile, transition to a single column with 24px side margins.
- **Floating Logic:** Content should often feel like it is "hovering" over the canvas. Avoid edge-to-edge containers; instead, use inset cards with heavy padding to emphasize the object-like nature of the UI.

## Elevation & Depth

This design system relies on a **4-layer shadow stack** to achieve the "Clay" effect. All light is assumed to come from the **Top-Left (135°)**.

1.  **Inner Highlight (Top-Left):** A light-colored (white or pale version of the surface color) inner shadow to simulate the rim light on a rounded edge.
2.  **Inner Shadow (Bottom-Right):** A darker, translucent inner shadow to give the object "thickness" and a concave/convex appearance.
3.  **Object Shadow (Direct):** A soft shadow close to the object to ground it.
4.  **Ambient Occlusion (Deep):** A wide, very soft, low-opacity shadow (tinted with the background color) to simulate the object's presence in 3D space.

**States:**
- **Resting:** Standard clay depth.
- **Hover:** The object moves -4px or -8px on the Y-axis, and the Ambient Occlusion shadow expands and softens.
- **Pressed:** The object scales down slightly (95-97%) and the outer shadows are replaced by a deep inner shadow to create a "squished" or "pushed-in" effect.

## Shapes

The shape language is strictly **Hyper-Rounded**. There are no sharp corners in this design system.

- **Interaction Elements (Buttons, Inputs):** Use a minimum of 20px radius. Small buttons may be fully pill-shaped.
- **Cards & Modules:** Standardized at 32px to create a soft, friendly frame for content.
- **Hero Sections & Large Containers:** Use 48px to 60px radii to emphasize the "molded" quality of the layout.
- **Consistency:** All stroke widths on icons or borders (if used) should be thick (2px+) and rounded to match the overall aesthetic.

## Components

### Buttons
Buttons are the primary tactile touchpoints. They must feature a prominent inner highlight on the top edge. 
- **Primary:** Neon Pink background with white text.
- **Secondary:** Lavender White background with Purple text (Subtle Clay).
- **Interaction:** On click, use a `scale(0.95)` transition to mimic the compression of clay.

### Navigation
The navigation is a **Glass-Clay Capsule**. A fixed position pill-shaped bar in the top-left or top-center. It uses a combination of `backdrop-filter: blur(12px)` and a semi-transparent white fill (80%), finished with a fine 1px white border and a standard clay shadow.

### Cards
Cards are the primary content containers. They do not have borders; instead, their edges are defined by the contrast between their surface color and the deep ambient shadow stack. Use 40px internal padding to give content "breathing room" within the thick edges.

### Inputs
Input fields should appear "sunken" into the clay surface in their resting state (using inner shadows) and "pop out" (standard clay lift) when focused.

### Chips & Tags
Small, highly rounded (pill-shaped) elements. Use high-saturation accent colors (Sky Blue, Emerald) to make these elements feel like small gems embedded in the UI.