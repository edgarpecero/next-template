/**
 * Index
 *
 * 1 Exports
 *   What other files import from this file.
 *   Box, Stack                             -> layout blocks
 *   Typography                             -> text
 *   BoxProps, StackProps, TypographyProps  -> their props
 */
// ═══ 1 Exports ═══

// MUI building blocks re-exported as they are; app code imports MUI only through components/ui.
export { default as Box } from '@mui/material/Box';
export type { BoxProps } from '@mui/material/Box';
export { default as Stack } from '@mui/material/Stack';
export type { StackProps } from '@mui/material/Stack';
export { default as Typography } from '@mui/material/Typography';
export type { TypographyProps } from '@mui/material/Typography';
