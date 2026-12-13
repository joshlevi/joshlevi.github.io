# Beta portfolio brief

## Direction

**Signal Becomes Form** — an experimental creative-technologist portfolio for Joshua Sizemore.

One persistent signal transforms through:

1. Signal — authorship and point of view
2. Resonance — CYMA / visible sound
3. Spectrum — Quint / color as a tool
4. System — code becoming a useful working system
5. Connection — projects, outcomes, and direct contact

## Build contract

- Branch: `beta`, based on current `origin/master`
- Lane A: pure-code GSAP + ScrollTrigger + Lenis
- Static GitHub Pages-compatible site
- Primary goal: project exploration, then contact
- Featured work: standalone CYMA and Quint repositories, plus Gargantua
- Featured work is registered in `assets/projects.js`; new entries use shared rendering
  and fall back to the adaptable `signal` visual when no custom treatment is specified
- Retain existing project routes unchanged
- Implement `?jump=<scrollY>` and set `window.__ready = true` only after settled
- Respect `prefers-reduced-motion`
- Create pinned ScrollTriggers before ambient/background triggers
- Verify desktop and mobile, then run copy gate
- Local only; do not deploy

## Art direction

- Palette: water black `#070908`, paper `#F1EDE4`, acid `#D8FF57`, rose `#E26E4B`, deep teal `#305047`
- Type: Kalnia display, Commissioner body, IBM Plex Mono technical labels
- Motion: elastic but precise; signal line remains the visual protagonist
- Avoid: generic cards, fake terminal chrome, retro-synth cosplay, captions that explain scrolling
- Keep Metatron Nexus as the final worldbuilding threshold at the bottom of the page
