/*
 * Portfolio project registry.
 *
 * Add a project by copying one object below. The renderer handles ordering,
 * alternating layout, metadata, tags, links, and unknown visual types.
 * Supported visuals: "water", "palette", "blackhole", and "signal" (default).
 */
window.PORTFOLIO_PROJECTS = [
  {
    slug: 'cyma',
    title: 'CYMA',
    href: 'https://joshlevi.github.io/cyma/',
    visual: 'water',
    label: 'Live instrument',
    discipline: 'Sound × Physics × Interaction',
    year: '2026',
    description: 'A browser-based cymatics instrument that shapes simulated water with a microphone, an audio file, a piano, or a synthesizer. It makes frequency physical without hiding the science.',
    tags: ['Real-time audio analysis', 'Gravity-capillary wave physics', 'Generative recording and snapshots'],
    action: 'Experience visible sound'
  },
  {
    slug: 'quint',
    title: 'Quint',
    href: 'https://joshlevi.github.io/quint/',
    visual: 'palette',
    label: 'Color tool',
    discipline: 'Color × Accessibility × Utility',
    year: '2026',
    description: 'A five-swatch palette studio built for momentum. Lock what works, shuffle what doesn’t, inspect contrast, and export production-ready CSS without leaving the canvas.',
    tags: ['Curated harmony modes', 'Live WCAG contrast checks', 'CSS variable export'],
    action: 'Make a five-color system',
    swatches: [
      ['#F3E6D3', 'Pale Clay'],
      ['#E26E4B', 'Rose'],
      ['#305047', 'Deep Teal'],
      ['#1A1814', 'Ink'],
      ['#A3B18B', 'Sage']
    ]
  },
  {
    slug: 'gargantua',
    title: 'Gargantua',
    href: 'https://github.com/joshlevi/gargantua',
    visual: 'blackhole',
    label: 'Relativistic raytracer',
    discipline: 'Physics × WebGL × Creative Code',
    year: '2026',
    description: 'A real-time Schwarzschild black-hole raytracer with interactive observer controls, cinematic views, telemetry, and quality profiles. A physics experiment built to be explored.',
    tags: ['Null-geodesic raytracing', 'Interactive orbit and views', 'Real-time telemetry'],
    action: 'Explore Gargantua'
  }
];
