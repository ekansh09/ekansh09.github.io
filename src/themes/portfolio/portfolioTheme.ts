import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// Set like a printed research paper: warm paper and black ink, with
// haematoxylin violet (the nuclear stain in H&E) as the one accent.
// Newsreader carries headings and long reading text; Figtree carries the
// interface, meta and captions. Fonts are self-hosted via portfolio.fonts.css.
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

    '--color-background-body': ['#f5f3ee', '#121214'],
    '--color-background-surface': ['#f5f3ee', '#121214'],
    '--color-background-card': ['#fbfaf7', '#18181b'],
    '--color-background-popover': ['#fbfaf7', '#1c1c20'],
    '--color-background-muted': ['#eeebe3', '#1a1a1e'],

    // Display sizes scale with the viewport, from phone to wide desktop.
    '--text-display-1-size': 'clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem)',
    '--text-display-1-leading': '1.06',
    '--text-display-2-size': 'clamp(2.125rem, 1.5rem + 2.5vw, 3.5rem)',
    '--text-display-2-leading': '1.1',
    '--text-display-3-size': 'clamp(1.625rem, 1.3rem + 1.3vw, 2.25rem)',
    '--text-display-3-leading': '1.2',

    // Headings in a regular serif: hierarchy comes from size, not weight.
    '--text-heading-1-weight': 'var(--font-weight-normal)',
    '--text-heading-2-weight': 'var(--font-weight-normal)',
    '--text-heading-3-weight': 'var(--font-weight-medium)',
    '--text-heading-4-weight': 'var(--font-weight-medium)',

    // "large" is the reading style: serif prose at a comfortable measure.
    '--text-large-size': '1.1875rem',
    '--text-large-weight': 'var(--font-weight-normal)',
    '--text-large-leading': '1.6',
  },
  components: {
    // Every framed picture (portrait, publication art, logos) gets the same
    // rounded, clipped corner.
    'aspect-ratio': {
      base: {borderRadius: 'var(--radius-container)', overflow: 'hidden'},
    },
    heading: {
      // Only the large display headings sit slightly tighter.
      'level:1': {letterSpacing: '-0.01em'},
      // Section headings are anchor targets: keep them clear of the sticky bar.
      'level:2': {letterSpacing: '-0.005em', scrollMarginTop: 'calc(var(--spacing-10) * 3)'},
    },
    // Reading text is set in the serif, like the body of a paper.
    text: {
      'type:large': {fontFamily: 'var(--font-family-heading)'},
    },
    // A plain paper bar whose items line up with the 1200px content column.
    'app-shell-header': {
      base: {
        backgroundColor: 'var(--color-background-body)',
        paddingInline: 'max(var(--spacing-4), calc((100% - 1200px) / 2 + var(--spacing-4)))',
      },
    },
  },
  localTokens: {
    // Logos are drawn for white, so their tile stays light in dark mode too.
    '--color-logo-tile': ['#ffffff', '#ebebef'],
  },
});
