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
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', '.github/modernize/**']),
]);

export default eslintConfig;
