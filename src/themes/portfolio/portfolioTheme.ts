import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// Set like a journal's web page: plain white, black text, grey hairlines and
// one ink-blue accent. No tinted paper, no violet.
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
    '--color-accent': ['#1f4b99', '#8db4ff'],
    '--color-on-accent': ['#ffffff', '#0b1a36'],
    '--color-text-accent': ['#1f4b99', '#9dbfff'],
    '--color-icon-accent': ['#1f4b99', '#9dbfff'],

    '--color-background-body': ['#ffffff', '#0e0e10'],
    '--color-background-surface': ['#ffffff', '#0e0e10'],
    '--color-background-card': ['#ffffff', '#161618'],
    '--color-background-popover': ['#ffffff', '#1b1b1e'],
    '--color-background-muted': ['#f4f4f5', '#19191c'],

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
    // The only card is the role label on the portrait: an inverted tag, dark
    // on the light page and light on the dark one.
    card: {
      base: {
        backgroundColor: 'var(--color-text-primary)',
        color: 'var(--color-background-body)',
        borderColor: 'transparent',
        // The tag resizes between roles; keep each role on one line meanwhile.
        overflow: 'hidden',
        whiteSpace: 'nowrap',
      },
    },
    // A plain bar whose items line up with the 1200px content column.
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
    // The role tag on the portrait is inverted (black on the light page, white
    // on the dark one), so its two parts take inverted colours: "an" in a
    // quiet grey, the role in the accent blue that reads on the tag.
    '--color-role-article': ['#b4b4bc', '#5a5a63'],
    '--color-role-name': ['#9dbfff', '#1f4b99'],
    // The food in the snake game (pages/snake.astro): eosin pink, the stain
    // that sits beside the ink-blue haematoxylin on a tissue slide.
    '--color-snake-food': ['#c2306b', '#f283b0'],
  },
});
