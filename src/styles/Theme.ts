'use client';

import { createTheme } from '@mui/material/styles';

// Brand colors of the product; a null value falls back to the template default.
export type ThemeColors = {
  primary?: string | null;
  secondary?: string | null;
};

const DEFAULT_COLORS = {
  primary: '#1A7BFF',
  secondary: '#0B2559',
};

const BODY = 'var(--font-body), system-ui, sans-serif';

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
