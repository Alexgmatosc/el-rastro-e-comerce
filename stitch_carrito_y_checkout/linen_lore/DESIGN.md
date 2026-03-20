# Design System Strategy: High-End Editorial Minimalism

## 1. Overview & Creative North Star: "The Tactile Digital"
The Creative North Star for this design system is **"The Tactile Digital."** Unlike standard e-commerce templates that feel rigid and mechanical, this system aims to mimic the experience of flipping through a high-end linen-paper lookbook. It is a digital environment that feels "comfy"—not through clutter, but through expansive breathing room and soft, organic layering.

We break the "template" look by using **intentional asymmetry**. Product images should not always be perfectly centered in grids; instead, they should bleed off the edges or overlap with large, elegant typography. By using the `xl` (3rem) roundedness and subtle tonal shifts, we create a UI that feels sculpted rather than coded.

---

## 2. Colors & Atmospheric Depth
Our palette is a sophisticated blend of Sage (`primary`), Sand (`secondary`), and Cream (`tertiary`).

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to section content. Boundaries must be defined solely through background color shifts. 
- *Instead of a border:* Use `surface-container-low` for a section sitting on a `surface` background.
- *Visual Result:* A seamless, high-end transition that feels like different weights of fabric layered together.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the surface tiers to create "nested" depth:
- **Base Layer:** `surface` (#faf9f5) for the main page background.
- **Content Blocks:** `surface-container-low` (#f4f4ef) for secondary sections like "Related Products."
- **Floating Elements:** `surface-container-lowest` (#ffffff) for high-priority cards or modals to give them a natural "lift."

### Signature Textures & Glassmorphism
To move beyond a flat "out-of-the-box" feel:
- **Glassmorphism:** Use `bg-surface/60 backdrop-blur-md` for sticky navigation bars and floating filters. This allows product imagery to bleed through, softening the interface.
- **The Glow Gradient:** For main CTAs or Hero sections, apply a subtle linear gradient from `primary` (#4f635a) to `primary-container` (#d1e8dc) at a 45-degree angle. This adds "visual soul" and depth that flat hex codes cannot achieve.

---

## 3. Typography: Editorial Authority
The system pairs the architectural stability of **Manrope** (Display/Headline) with the effortless readability of **Inter** (Body/Labels).

- **Display Scale:** Use `display-lg` (3.5rem) for hero statements. Tighten letter-spacing to `-0.04em` to create a "custom boutique" feel.
- **Headline to Body:** Headlines should be used sparingly to anchor the eye. Use `headline-md` for product categories.
- **Hierarchy as Identity:** By using `label-md` in all-caps with `tracking-widest`, we transform functional text into a design element, reminiscent of high-end clothing tags.

---

## 4. Elevation & Depth: Tonal Layering
We reject the heavy drop-shadows of the early web. We achieve hierarchy through **Ambient Light**.

- **The Layering Principle:** Avoid `z-index` hacks. Achieve depth by stacking tiers. A `surface-container-lowest` card placed on a `surface-container-low` background creates a soft, natural lift without a single pixel of shadow.
- **Ambient Shadows:** For elements that truly float (like a shopping bag drawer), use an extra-diffused shadow: `shadow-[0_20px_50px_rgba(79,99,90,0.08)]`. Note the color: the shadow is a tinted version of our `primary` green, not grey.
- **The "Ghost Border" Fallback:** If accessibility requires a container boundary, use `outline-variant` (#b0b3ad) at **10% opacity**. It should be felt, not seen.

---

## 5. Components: The Softened Primitive

### Buttons
- **Primary:** Rounded `full`, background `primary`, text `on-primary`. No border.
- **Secondary:** Rounded `full`, background `secondary-container`, text `on-secondary-container`.
- **States:** On hover, do not shift color dramatically; instead, apply a subtle `scale-105` and deepen the ambient shadow.

### Cards & Lists (The Divider Ban)
- **Product Cards:** Forbid the use of divider lines. Separate product info from imagery using a `3` (1rem) spacing gap.
- **Product Lists:** Use the Spacing Scale `12` (4rem) to separate items. Vertical whitespace is our primary separator.

### Input Fields
- **Style:** Use `surface-container-high` backgrounds with `rounded-md` (1.5rem). 
- **Interaction:** On focus, transition the background to `surface-container-lowest` and add a 1px "Ghost Border" using `primary` at 20% opacity.

### Featured Component: "The Comfy Carousel"
An asymmetrical product slider where the active image uses `rounded-xl` (3rem) and secondary images use `rounded-lg` (2rem) and 80% opacity, creating a sense of focus and soft depth.

---

## 6. Do’s and Don’ts

### Do:
- **Do** use `spacing-16` or `spacing-20` for section margins. Wide margins signal luxury.
- **Do** overlap text onto images. Place `display-sm` type so it partially obscures a non-essential part of a high-quality lifestyle photo.
- **Do** use `primary-fixed-dim` for inactive states rather than grey. Keep the palette "warm."

### Don’t:
- **Don’t** use pure black (#000000) for text. Always use `on-surface` (#30332f) to maintain the soft aesthetic.
- **Don’t** use `rounded-none`. Everything in this brand must feel touchable and "broken-in," like washed linen.
- **Don’t** use standard 12-column grids for everything. Break the grid for "Editorial Callouts" to keep the user engaged.

---

## 7. Tailwind Configuration Reference