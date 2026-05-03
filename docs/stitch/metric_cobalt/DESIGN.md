# Design System Specification: The Precision Curator

## 1. Overview & Creative North Star
The "Creative North Star" for this design system is **The Precision Curator**. 

In an industry often cluttered with generic templates, this system seeks to establish authority through "Atmospheric Professionalism." We are moving away from the standard "boxed-in" UI. Instead, we use expansive white space, intentional asymmetry, and tonal depth to create an editorial experience that feels more like a high-end concierge service than a basic utility. By leveraging high-contrast typography scales and overlapping elements, we signal to the user that the local businesses they are booking are premium, vetted, and trustworthy.

---

## 2. Colors & Tonal Depth
Our palette is rooted in a foundation of deep, authoritative charcoals and sophisticated blues, punctuated by a "vibrant life" emerald accent.

### The Palette
*   **Primary Foundation:** `primary_container` (#111c2d) provides the deep, trustworthy "Charcoal-Blue" base for navigation and deep-immersion headers.
*   **The Accent:** `on_tertiary_container` (#069669) and `tertiary_fixed` (#85f8c4) represent the Emerald Green energy. This is reserved strictly for conversion points and success states.
*   **Surface Neutrals:** From `surface_container_lowest` (#ffffff) to `surface_dim` (#d8dadc), these provide our layering canvas.

### The "No-Line" Rule
**Borders are a failure of hierarchy.** In this design system, 1px solid borders are prohibited for sectioning or containment. Boundaries must be defined solely through:
1.  **Background Shifts:** Placing a `surface_container_low` card on a `surface` background.
2.  **Tonal Transitions:** Using the hierarchy of surfaces to define edge cases.
3.  **Negative Space:** Using a generous spacing scale to allow the eye to perceive boundaries without physical lines.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of fine paper. 
*   **Level 0:** `surface` (#f7f9fb) is your global canvas.
*   **Level 1:** `surface_container_low` (#f2f4f6) for secondary content areas.
*   **Level 2:** `surface_container_lowest` (#ffffff) for the most interactive, "top-level" cards to make them pop against the base.

### The "Glass & Gradient" Rule
To avoid a flat, "out-of-the-box" look:
*   **Signature Textures:** Use subtle linear gradients for primary CTAs, transitioning from `primary` to `primary_container`. 
*   **Glassmorphism:** For floating booking summaries or sticky navigation, use `surface` colors at 80% opacity with a `backdrop-blur` of 12px–20px. This ensures the app feels integrated and "liquid" rather than static.

---

## 3. Typography
We utilize a dual-typeface strategy to balance editorial sophistication with functional clarity.

*   **Display & Headlines (Manrope):** Chosen for its modern, geometric structure. Use `display-lg` (3.5rem) and `headline-lg` (2rem) with tight letter-spacing (-0.02em) to create an authoritative, "magazine-style" hierarchy. 
*   **Body & Labels (Inter):** The workhorse. Inter provides maximum legibility for service descriptions and booking details.
*   **The Intentional Gap:** Use the high contrast between `display-md` (2.75rem) for service titles and `label-sm` (0.6875rem) for metadata to create a sense of scale and importance. This "Big/Small" dynamic is the hallmark of premium design.

---

## 4. Elevation & Depth
We eschew traditional "Drop Shadows" in favor of **Ambient Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by stacking. A `surface_container_lowest` card sitting on a `surface_container` section creates a natural "lift" that feels modern and clean.
*   **Ambient Shadows:** If a floating element (like a mobile booking drawer) requires a shadow, it must be an "Ambient Shadow": 
    *   `Color`: A 10% opacity version of `on_surface` (#191c1e).
    *   `Blur`: Large (30px - 50px).
    *   `Y-Offset`: Subtle (8px - 12px).
*   **The "Ghost Border" Fallback:** In high-density calendar views where separation is vital, use a "Ghost Border": `outline_variant` (#c6c6cd) at 15% opacity. Never use 100% opaque borders.

---

## 5. Components

### Cards & Lists
*   **Standard:** Cards use the `xl` (0.75rem) roundedness. 
*   **Rule:** Forbid the use of divider lines. Separate list items using vertical white space or by alternating background tones (e.g., `surface` to `surface_container_low`). 
*   **Interaction:** On hover, cards should shift from `surface_container_low` to `surface_container_lowest` with a subtle Ambient Shadow.

### Buttons
*   **Primary:** Emerald gradient (`tertiary_fixed_dim` to `on_tertiary_container`). Roundedness: `full`. No shadow, just tonal vibrance.
*   **Secondary:** `primary_container` background with `on_primary` text. This provides the "Charcoal" trust anchor.
*   **Tertiary:** Text-only with an emerald `label-md` weight.

### Calendar Elements
*   **Date Pickers:** Use a "No-Grid" approach. Dates should float on a `surface_container_lowest` background. 
*   **Selected State:** Use the `tertiary_fixed` (#85f8c4) emerald circle behind the date.
*   **Current Day:** A simple dot indicator using `primary`. Avoid heavy boxing.

### Input Fields
*   **Style:** Minimalist. No bottom line or full box. Use a `surface_container_highest` (#e0e3e5) background with `lg` (0.5rem) roundedness.
*   **Focus State:** A 2px "Ghost Border" of `primary` at 30% opacity.

---

## 6. Do's and Don'ts

### Do:
*   **Embrace Asymmetry:** Align headlines to the left but allow imagery or cards to bleed off the right edge of the grid for an editorial feel.
*   **Use Tonal Shifts:** Always ask: "Can I separate these elements with color rather than a line?"
*   **Prioritize Breathing Room:** When in doubt, double the padding. Premium experiences feel unhurried.

### Don't:
*   **Don't Use Pure Black:** Use `primary_container` (#111c2d) for deep tones to maintain a sophisticated "midnight" hue.
*   **Don't Use 1px Dividers:** They clutter the UI and make the app look like a standard administrative tool.
*   **Don't Default to "Medium" Rounding:** Stick to the scale. Use `xl` for large containers and `full` for interactive pills/buttons to maintain a consistent language of "soft-professionalism."