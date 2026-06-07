import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import unicorn from 'eslint-plugin-unicorn';
import importPlugin from 'eslint-plugin-import';
import prettierConfig from 'eslint-config-prettier';

export default [
  {
    files: ['**/*.{js,mjs,cjs}'],
    ...js.configs.recommended,
    languageOptions: {
      globals: globals.browser,
    },
  },

  {
    files: ['**/*.{ts,mts,cts}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: process.cwd(),
      },
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      import: importPlugin,
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',

      'no-magic-numbers': ['error', { ignore: [0, 1] }],
      'max-lines-per-function': ['error', 40],

      'import/no-unresolved': 'off',
    },
  },

  {
    files: ['eslint.config.ts'],
    languageOptions: {
      parserOptions: {
        project: null,
      },
    },
  },

  ...tseslint.configs.recommendedTypeChecked,

  {
    files: ['**/*.{js,ts}'],
    plugins: {
      unicorn,
    },
    rules: {
      ...unicorn.configs.recommended.rules,
      'unicorn/prefer-global-this': 'off',
    },
  },

  prettierConfig,
];
