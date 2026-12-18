import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// Accent taken from haematoxylin, the blue-violet nuclear stain in H&E
// histology slides: a quiet nod to computational pathology.
// Fonts are self-hosted from @fontsource-variable and loaded by
// portfolio.fonts.css beside this file.
export const portfolioTheme = defineTheme({
  name: 'portfolio',
  extends: neutralTheme,
  typography: {
    body: {
      family: 'Figtree Variable',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
    },
    heading: {
      family: 'Newsreader Variable',
      fallbacks: 'Georgia, "Times New Roman", serif',
    },
  },
  tokens: {
    '--color-accent': ['#3b3a9e', '#aaa6ff'],
    '--color-on-accent': ['#ffffff', '#16153d'],
    // The neutral base draws accent text and icons in its ink colour;
    // point them at the accent so eyebrows, links and icons carry it.
    '--color-text-accent': ['#3b3a9e', '#bdb9ff'],
    '--color-icon-accent': ['#3b3a9e', '#bdb9ff'],
    '--text-heading-1-weight': 'var(--font-weight-medium)',
    '--text-heading-2-weight': 'var(--font-weight-medium)',
    '--text-heading-3-weight': 'var(--font-weight-semibold)',
  },
  components: {
    // Every framed picture on the site (portrait, publication art, logos)
    // gets the same rounded, clipped corner.
    'aspect-ratio': {
      base: {borderRadius: 'var(--radius-container)', overflow: 'hidden'},
    },
    // Section headings are anchor targets: keep them clear of the sticky bar.
    heading: {
      'level:2': {scrollMarginTop: 'calc(var(--spacing-10) * 2)'},
    },
  },
  // Affiliation logos are drawn for white backgrounds, so their tile stays
  // light in dark mode too.
  localTokens: {
    '--color-logo-tile': ['#ffffff', '#ebebef'],
  },
});
