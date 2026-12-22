import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettierRecommended,
  // Same rules as qbiko_next/.eslintrc.json, written in the flat format ESLint 9+ actually reads.
  {
    rules: {
      'prettier/prettier': ['error', { endOfLine: 'auto' }],
      'react/react-in-jsx-scope': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/no-empty-function': 'warn',
      '@typescript-eslint/no-non-null-asserted-optional-chain': 'warn',
      camelcase: ['warn', { ignoreImports: true }],
      'spaced-comment': 'error',
      quotes: ['error', 'single', { avoidEscape: true }],
      'no-duplicate-imports': 'error',
      'react/display-name': 'off',
      'no-prototype-builtins': 'warn',
      'no-async-promise-executor': 'warn',
      'react/no-children-prop': 'warn',
      'react/prop-types': 'off',
      '@typescript-eslint/no-unused-expressions': 'off',
    },
  },
  // MUI goes through src/components/ui; the theme and the providers may import it directly.
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/components/ui/**', 'src/styles/**', 'src/context/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@mui/material',
                '@mui/material/*',
                '@mui/icons-material',
                '@mui/icons-material/*',
                '@mui/x-data-grid',
                '@mui/x-data-grid/*',
                '@mui/x-date-pickers',
                '@mui/x-date-pickers/*',
              ],
              message: 'Import MUI through @/components/ui.',
            },
          ],
        },
      ],
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', '.github/modernize/**']),
]);

export default eslintConfig;
