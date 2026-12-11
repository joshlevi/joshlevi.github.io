---
name: Joshua Sizemore Portfolio
description: A cinematic signal laboratory for an experimental creative technologist.
colors:
  signal-black: "#070908"
  warm-paper: "#F1EDE4"
  electric-acid: "#D8FF57"
  spectrum-rose: "#E26E4B"
  resonant-teal: "#305047"
  quiet-sage: "#A3B18B"
  nexus-violet: "#9D8CFF"
typography:
  display:
    fontFamily: "Kalnia, serif"
    fontSize: "clamp(3.5rem, 8vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Commissioner, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "0.68rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.1em"
rounded:
  media: "0.4rem"
  section: "2.5rem"
  control: "999px"
spacing:
  edge: "clamp(1.5rem, 6vw, 6rem)"
  section-y: "clamp(7rem, 12vw, 12rem)"
components:
  contact-primary:
    backgroundColor: "{colors.signal-black}"
    textColor: "{colors.electric-acid}"
    rounded: "{rounded.control}"
    padding: "1.2rem 1.4rem 1.2rem 2rem"
---

# Design System: Joshua Sizemore Portfolio

## Overview

**Creative North Star: "The Signal Laboratory"**

The portfolio behaves like one continuous experiment: a signal becomes water, color,
code, useful systems, and human connection. The interface is editorial and cinematic
rather than app-like. Large typographic fields and project-scale demonstrations carry
the experience; navigation and metadata recede.

Metatron Nexus is allowed a distinct violet cosmic atmosphere because it is a doorway
into another authored world, not another software card.

**Key Characteristics:**

- black, paper, and rare electric-acid contrast;
- expressive editorial display typography;
- monospace reserved for measurement, sequence, and technical metadata;
- full-width transformations followed by spacious case-study compositions;
- motion that expresses a state change rather than decorating a static layout.

## Colors

The palette moves between a near-black laboratory and warm editorial paper, with accent
colors borrowed from the projects themselves.

### Primary

- **Signal Black** (#070908): the film, contact surface, and technical foundation.
- **Electric Acid** (#D8FF57): signal state, active emphasis, and primary contact energy.

### Secondary

- **Resonant Teal** (#305047): CYMA-adjacent depth and the About surface.
- **Spectrum Rose** (#E26E4B): Quint spectrum and limited project accents.
- **Nexus Violet** (#9D8CFF): exclusive to the Metatron Nexus threshold.

### Neutral

- **Warm Paper** (#F1EDE4): project-reading surface and dark-mode foreground.
- **Quiet Sage** (#A3B18B): a spectrum color, not a global status color.

**The Rare Signal Rule.** Electric acid is an event, not a wash. Use it for signal,
focus, or decisive action.

## Typography

**Display Font:** Kalnia (serif fallback)

**Body Font:** Commissioner (sans-serif fallback)

**Label/Mono Font:** IBM Plex Mono

Kalnia provides authored, expressive scale; Commissioner keeps explanations grounded
and legible; IBM Plex Mono makes technical material feel measured rather than costumed.

### Hierarchy

- **Display** (500, up to 6rem, 0.88–0.9): film beats and major section statements.
- **Project Title** (500, up to 6rem, 0.88): project identity.
- **Body** (400, 1–1.35rem, 1.5): descriptions, with a practical measure near 65ch.
- **Label** (500, 0.58–0.72rem, tracked uppercase): telemetry, metadata, and controls.

**The One Display Voice Rule.** Kalnia owns authored statements; do not introduce a
second expressive face for individual projects.

## Layout

The film uses a sticky viewport within a tall scroll driver. Below it, projects alternate
between a large artifact field and a narrower explanatory column. Section padding uses
`clamp(7rem, 12vw, 12rem)` vertically and `clamp(1.5rem, 6vw, 6rem)` horizontally.

At 800px and below, project stories become a single vertical sequence, the identity
wordmark collapses to its mark, and the header gains a dark translucent surface. At
600px and below, specialized project art adapts rather than merely shrinking.

## Elevation & Depth

The system is primarily flat and layered. Depth comes from tonal fields, overlap,
controlled blur inside subject-specific visuals, and restrained shadows on the simulated
phone or black-hole field. Generic containers do not receive decorative shadows.

## Shapes

Project media uses nearly square corners (`0.4rem`). The project section receives the
large rounded handoff (`2.5rem` desktop, `1.5rem` mobile). Pills are reserved for
compact metadata and actionable controls. Circular geometry belongs to signal, water,
orbit, and contact motifs.

## Components

### Navigation

Fixed, minimal, and uppercase. It uses IBM Plex Mono and current-color behavior. On
mobile it sits on a translucent Signal Black surface to remain legible across project
backgrounds.

### Project Stories

Project content comes from `assets/projects.js`. Each entry receives media, discipline,
year/status, title, description, tags, and one action. Supported visual treatments are
water, palette, black hole, and the generic signal fallback. Every new treatment must
still work in the shared alternating and stacked layouts.

### Contact

The primary contact control is a wide outlined pill in Electric Acid with a solid circular
arrow endpoint. Hover inverts the surface and lifts it slightly; keyboard focus remains
visible.

### Metatron Nexus Threshold

The final threshold uses Signal Black shifted toward violet, sparse point light, centered
copy, and a single external action. It should feel like crossing into another system
without becoming a full synopsis.

## Do's and Don'ts

### Do:

- **Do** let working artifacts occupy more visual space than explanatory copy.
- **Do** register new projects in `assets/projects.js`.
- **Do** keep mobile visual treatments composed for portrait space.
- **Do** preserve reduced-motion and keyboard-accessible alternatives.
- **Do** put major visual or structural explorations on clearly named branches.

### Don't:

- **Don't** turn the page into a grid of generic equal-weight cards.
- **Don't** present unfinished experiments as verified results.
- **Don't** crowd every interest or modality onto the homepage.
- **Don't** fabricate metrics, testimonials, medical outcomes, or Metatron canon.
- **Don't** reuse Nexus violet as a general portfolio accent.
