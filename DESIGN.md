---
name: "bolko.dev"
description: "A dark software engineering portfolio with blue accents and a technical hero."
colors:
  background: "#09090b"
  surface: "#111113"
  surface-hover: "#18181b"
  foreground: "#fafafa"
  muted: "#a1a1aa"
  primary: "#3b82f6"
  primary-hover: "#60a5fa"
  border: "#27272a"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "60px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "36px"
    fontWeight: 600
    lineHeight: "40px"
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "28px"
  body:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "28px"
  body-compact:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "24px"
  label:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
rounded:
  base: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  2: "8px"
  3: "12px"
  4: "16px"
  6: "24px"
  8: "32px"
  12: "48px"
  20: "80px"
  28: "112px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-outline:
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-outline-hover:
    backgroundColor: "{colors.surface}"
  technology-chip:
    backgroundColor: "{colors.background}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 10px"
  project-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
  language-switch:
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px"
  language-switch-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
    padding: "4px 8px"
  header:
    height: "64px"
---

# Design System: bolko.dev

## Overview

**Creative North Star** — Blue-lit engineering portfolio

The portfolio opens with a viewport-height introduction on near-black. Oversized Space Grotesk lettering and a blue surname establish the identity. A faint grid and rotating technology marks sit behind the desktop introduction, while a soft blue glow carries through to mobile.

Below the hero, alternating charcoal surfaces, thin borders, and generous section padding frame the biography, projects, and contact details. Project screenshots supply their own color within a consistent card layout.

**Key Characteristics**

- Near-black canvas, charcoal surfaces, and one interface accent
- Space Grotesk throughout, with tight, semibold headings
- A masked desktop technology grid and a soft hero glow
- Project imagery framed by thin borders and compact labels

## Colors

### Primary

- **Blue** (`primary`) colors the surname, wordmark suffix, section labels, primary actions, and selected language. **Light Blue** (`primary-hover`) is the primary action hover color.
- The hero glow uses the primary blue at 15% opacity. Project screenshots retain their own colors.

### Neutral

- **Near Black** (`background`) is the page canvas, preview backing, and chip fill. **Charcoal** (`surface`) distinguishes the About and contact sections and the project cards. **Hover Charcoal** (`surface-hover`) backs the mobile menu control on hover.
- **Off White** (`foreground`) is the main text. **Cool Gray** (`muted`) is used for body copy, secondary links, and icons. **White** is used on filled actions and the selected language. **Dark Gray** (`border`) draws dividers and outlines.

## Typography

Space Grotesk with a sans-serif fallback is used throughout. The frontmatter records base sizes. The hero name scales from 60px to 96px at 768px and 128px at 1024px, with 600 weight, a 1:1 line height, and tight tracking. The About and Projects headings grow from 36px to 60px at 768px. The contact heading grows from 30px to 36px.

Project titles are 20px/28px at weight 500. Project descriptions use 16px/28px, About paragraphs use 16px/32px, and the hero introduction uses 16px/28px with an 18px size at 768px. Small navigation and action labels use 14px/20px. Technology chips and language labels use 12px/16px. Preview fallback labels are uppercase with 0.2em tracking.

## Layout

- The hero fills at least the viewport height. Its introduction is vertically centered, aligned left with a 32px inset, and kept within a 1152px wrapper. The introductory paragraph has a 576px maximum width.
- About, Projects, and contact use centered 1152px wrappers with 24px side padding, increasing to 32px at 768px. About and Projects use 80px vertical padding, increasing to 112px at 768px. Contact uses 64px.
- The project grid uses 24px gutters and switches from one column to two at 768px. About gains a 260px profile column with a 48px gap at 1024px.
- The fixed header is 64px high with 16px side padding. The burger menu gives way to inline navigation at 768px. The footer's legal row becomes horizontal at 640px, and its main contact and social groups align horizontally at 768px.

## Elevation & Depth

Thin, one-pixel borders separate surfaces and frame cards. The header uses 40px backdrop blur above scrolling content. In the hero, a 500px soft blue circle uses 140px blur beneath a soft-light grain layer. The desktop grid fades at its edges through a radial mask. Website cards move up 4px on hover, and preview images scale to 1.02.

## Shapes

Buttons, language control frames, and technology chips use 6px corners. Selected desktop language buttons use 4px corners inside the frame. Project cards use 12px corners and clip their media. The missing-preview icon frame uses 8px corners. The profile portrait is 128px square, circular, bordered, and cropped with object-fit cover.

## Components

- **Primary action.** Blue fill, white 14px/20px medium label, 10px × 20px padding, and 6px radius. The fill lightens on hover. The contact version adds a 17px leading mail icon.
- **Outline action.** Transparent fill, one-pixel dark gray outline, and the same label scale and radius. The hero version takes the charcoal surface on hover. The full-width CV variant uses 16px horizontal padding, a leading download icon, and a blue hover fill.
- **Project card.** A bordered charcoal frame contains a 16:9 preview, then a 24px inset for title, description, wrapping technology chips, and a separated action row. Missing previews retain the aspect ratio with a centered icon and uppercase label. Every card gains a translucent blue border on hover. Demo website cards also lift and respond to Enter or Space.
- **Technology chip.** Near-black fill, dark gray outline, muted 12px label, 14px icon where available, and 4px × 10px padding. Chips have no interactive styling.
- **Navigation and language switch.** The wordmark has a blue suffix. Muted section links brighten on hover. The desktop selector uses a bordered frame and a blue selected segment. On mobile, the menu opens under the header and shows the language choices below the section links.
- **Hero technology grid.** At 1024px and up, the masked grid occupies the right 65% of the hero and uses 120px cells. Five muted icons rotate through positions, one at a time, with an 800ms fade and scale transition. Hero content enters with a 700ms fade and 20px rise, staggered by 100ms. About content uses a separate 1s viewport reveal. The CSS reduced-motion query disables smooth scrolling. The current component animations have their own timing.
- **Keyboard focus.** The site leaves link and button focus styling to the browser.

## Do's and Don'ts

### Do:

- **Do** use the primary blue for the surname, wordmark suffix, section labels, and selected or primary actions.
- **Do** preserve the 16:9 preview frame for both screenshots and unavailable previews.
- **Do** keep technology labels compact, monochrome, and able to wrap.

### Don't:

- **Don't** add drop shadows to the project cards. Their surface, border, and hover treatment establish separation.
- **Don't** apply the animated technology grid to other sections or show it below 1024px.
- **Don't** show project actions for unavailable destinations.
