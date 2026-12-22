'use client';

/**
 * Index
 *
 * 1 Types
 *   Brand colors a product can override.
 *   ThemeColors             -> primary, secondary; null = the template default
 *
 * 2 Public functions
 *   What the theme provider calls to build the theme.
 *   createAppTheme(colors)  -> MUI theme with the product's brand colors
 *
 * 3 Constants
 *   The template's own look: default colors and fonts.
 *   DEFAULT_COLORS          -> brand colors used when none are given
 *   BODY                    -> body font stack
 */
import { createTheme } from '@mui/material/styles';

// ═══ 1 Types ═══

// Brand colors of the product; a null value falls back to the template default.
export type ThemeColors = {
  primary?: string | null;
  secondary?: string | null;
};

// ═══ 2 Public functions ═══

export function createAppTheme(colors: ThemeColors = {}) {
  const primary = colors.primary ?? DEFAULT_COLORS.primary;
  const secondary = colors.secondary ?? DEFAULT_COLORS.secondary;

  return createTheme({
    cssVariables: true,
    palette: {
      primary: { main: primary },
      secondary: { main: secondary },
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: BODY,
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
      },
    },
  });
}

// ═══ 3 Constants ═══

const DEFAULT_COLORS = {
  primary: '#1A7BFF',
  secondary: '#0B2559',
};

const BODY = 'var(--font-body), system-ui, sans-serif';
