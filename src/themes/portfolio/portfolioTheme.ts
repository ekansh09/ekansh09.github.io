import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// Palette taken from H&E histology: haematoxylin (blue-violet, nuclei) is the
// accent; eosin (pink, cytoplasm) appears only in the hero's tissue drawing.
// Surfaces are warm paper in light mode and ink in dark mode.
// Fonts are self-hosted from @fontsource-variable via portfolio.fonts.css.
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
    '--color-text-accent': ['#3b3a9e', '#bdb9ff'],
    '--color-icon-accent': ['#3b3a9e', '#bdb9ff'],

    '--color-background-body': ['#f4f2ec', '#0b0b0f'],
    '--color-background-surface': ['#fbfaf7', '#111116'],
    '--color-background-card': ['#ffffff', '#17171d'],
    '--color-background-popover': ['#ffffff', '#1b1b22'],
    '--color-background-muted': ['#f1eee6', '#18181f'],

    // Display sizes scale with the viewport, from phone to wide desktop.
    '--text-display-1-size': 'clamp(2.6rem, 1.55rem + 4.4vw, 5.4rem)',
    '--text-display-1-leading': '1.02',
    '--text-display-2-size': 'clamp(2.15rem, 1.45rem + 2.9vw, 3.9rem)',
    '--text-display-2-leading': '1.08',
    '--text-display-3-size': 'clamp(1.75rem, 1.3rem + 1.7vw, 2.75rem)',
    '--text-display-3-leading': '1.14',

    '--text-heading-1-weight': 'var(--font-weight-medium)',
    '--text-heading-2-weight': 'var(--font-weight-medium)',
    '--text-heading-3-weight': 'var(--font-weight-semibold)',
  },
  components: {
    // Every framed picture (portrait, publication art, logos) gets the same
    // rounded, clipped corner.
    'aspect-ratio': {
      base: {borderRadius: 'var(--radius-container)', overflow: 'hidden'},
    },
    heading: {
      // Display headings sit tighter, as large serif type should.
      base: {letterSpacing: '-0.015em'},
      // Section headings are anchor targets: keep them clear of the sticky bar.
      'level:2': {scrollMarginTop: 'calc(var(--spacing-10) * 3)'},
    },
    // A frosted bar whose items line up with the 1200px content column.
    'app-shell-header': {
      base: {
        backgroundColor: 'color-mix(in oklab, var(--color-background-surface) 78%, transparent)',
        backdropFilter: 'saturate(160%) blur(14px)',
        paddingInline: 'max(var(--spacing-4), calc((100% - 1200px) / 2 + var(--spacing-4)))',
      },
    },
  },
  localTokens: {
    // Logos are drawn for white, so their tile stays light in dark mode too.
    '--color-logo-tile': ['#ffffff', '#ebebef'],
    // Stain colours for the hero's tissue drawing.
    '--color-stain-nucleus': ['#4b3fa8', '#8f86ff'],
    '--color-stain-cytoplasm': ['#e9a7c4', '#6d3a5c'],
    '--color-stain-ground': ['#f7e9ef', '#1a1320'],
  },
});
