'use client';

import { useMemo } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { createAppTheme, type ThemeColors } from '@/styles/Theme';

type Props = {
  colors?: ThemeColors;
  children: React.ReactNode;
};

// Builds the MUI theme on the client from plain colors, so a server page can pass them as props.
export default function ThemeRegistry({ colors, children }: Props) {
  const primary = colors?.primary;
  const secondary = colors?.secondary;
  const theme = useMemo(() => createAppTheme({ primary, secondary }), [primary, secondary]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
