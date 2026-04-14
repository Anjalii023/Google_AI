# Design System Strategy: The Ethereal Wellness Interface

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Sanctuary"**

This design system moves away from the aggressive, data-heavy density of traditional fitness trackers. Instead, it embraces a "Digital Sanctuary" philosophy—a space that feels as restorative as the wellness habits it tracks. 

The experience is defined by **Atmospheric Weightlessness**. We break the "template" look by utilizing extreme white space, intentional asymmetry in card layouts, and a "floating" architecture. By prioritizing breathable margins and soft, organic layering, we transform a calorie tracker into a premium lifestyle companion. Every interaction should feel like a deep breath: quiet, effortless, and revitalizing.

---

## 2. Color & Surface Philosophy
The palette is rooted in nature’s restorative tones, utilizing a "High-Key" value range to ensure the interface never feels heavy or clinical.

### The Palette (Material Design Mapping)
- **Primary (Meadow Green):** `#006e2f` (Core actions and brand presence)
- **Secondary (Sky Breath):** `#006591` (Informational accents and flow)
- **Tertiary (Lavender Calm):** `#842bd2` (Mindfulness and secondary tracking)
- **Neutral (Mint Mist/White):** `#f0fdf4` to `#ffffff` (The canvas of the sanctuary)

### The "No-Line" Rule
Traditional 1px borders are strictly prohibited for sectioning. Structural boundaries must be defined solely through:
1.  **Tonal Shifts:** Moving from `surface` (`#f0fdf4`) to `surface-container-low` (`#eaf7ee`).
2.  **Negative Space:** Using a minimum of 32px-48px gaps to define content blocks.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers of frosted glass.
*   **Base Layer:** `surface` (#f0fdf4) – The infinite background.
*   **The Inset:** `surface-container-low` (#eaf7ee) – For grouping related sub-elements.
*   **The Floating Card:** `surface-container-lowest` (#ffffff) – Reserved for the most important interactive data points to provide "pop."

### The "Glass & Gradient" Rule
To elevate the "Premium Tech" feel, use **Glassmorphism** for navigation bars and floating action buttons.
*   **Formula:** `surface-container-lowest` at 70% opacity + `backdrop-blur: 20px`.
*   **Signature Textures:** Use subtle linear gradients for Primary Buttons (Meadow Green `#22c55e` to Primary `#006e2f`) to give elements a "tangible" 3D soul.

---

## 3. Typography: Editorial Sophistication
We use **Plus Jakarta Sans** not just for legibility, but as a design element. The hierarchy is exaggerated to create an editorial feel.

*   **Display (Large/Medium):** 3.5rem / 2.75rem. Used for daily calorie totals or "Hero" morning greetings. Letter spacing: -0.02em.
*   **Headline (Small/Medium):** 1.5rem / 1.75rem. For section titles. These should have generous top-padding to let the content breathe.
*   **Title (Medium):** 1.125rem. Semi-bold. Used for card headers.
*   **Body (Medium/Large):** 0.875rem / 1rem. Always use `on-surface-variant` (#3d4a3d) for body text to reduce harsh contrast and maintain the "Pastel" softness.

---

## 4. Elevation & Depth
In this system, depth is felt, not seen. We avoid the "heavy lifting" of dark shadows.

### The Layering Principle
Achieve lift by stacking surface tiers. A `surface-container-lowest` (White) card placed on a `surface` (Mint Mist) background creates a natural, soft elevation without a single pixel of shadow.

### Ambient Shadows
When a card must float over a complex background (like a recipe photo), use an **Ambient Shadow**:
*   **Color:** `rgba(19, 30, 25, 0.04)` (A tinted version of the dark neutral).
*   **Blur:** 40px to 60px.
*   **Spread:** -5px.

### The "Ghost Border" Fallback
If a boundary is required for accessibility, use a **Ghost Border**: `outline-variant` (#bccbb9) at **15% opacity**. It should be felt as a whisper of a line, never a hard edge.

---

## 5. Components

### Buttons & Pills
*   **Primary:** Meadow Green gradient, `full` (9999px) radius. High-contrast white text.
*   **Secondary/Tertiary:** `surface-container-high` background with `on-surface` text. No border.
*   **States:** On hover/tap, apply a subtle scale-down effect (0.98) rather than a color change to mimic physical compression.

### Cards (The "Signature Wellness" Card)
*   **Radius:** `md` (24px/1.5rem).
*   **Padding:** Always 24px internal padding. 
*   **Styling:** No dividers. Separate content using `title-sm` headers and `body-md` text with a 12px vertical gap.

### Input Fields
*   **Style:** Minimalist. `surface-container-lowest` fill.
*   **Focus State:** Instead of a heavy border, the field should expand slightly or the background should shift to a subtle `secondary-container` (#39b8fd) glow.

### Progress Gauges (Calorie/Water)
*   Avoid thin, "wireframe" progress bars. Use thick, soft-ended strokes (12px+) with rounded caps.
*   Use `secondary` (Sky Breath) for hydration and `primary` (Meadow Green) for nutrition to create an instant mental color-association.

---

## 6. Do’s and Don’ts

### Do:
*   **DO** use "Asymmetric Padding." Give more space at the top of a scroll view than at the bottom to create a sense of upward movement.
*   **DO** use `surface-bright` (#f0fdf4) for full-screen transitions to keep the eyes relaxed.
*   **DO** use icon sets with "Soft" or "Round" profiles to match the 24px card radius.

### Don’t:
*   **DON'T** use pure black (#000000) for text. Always use `on-surface` (#131e19).
*   **DON'T** use dividers or lines to separate list items. Use 16px of vertical space or a very subtle background toggle between `surface` and `surface-container-low`.
*   **DON'T** use sharp corners (0px-8px). They break the "Wellness" psychology of the system.