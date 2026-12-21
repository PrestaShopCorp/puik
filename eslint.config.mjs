import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import vue from 'eslint-plugin-vue';
import globals from 'globals';
import typescriptParser from '@typescript-eslint/parser';

/**
 * Lint rules, first tier.
 *
 * Everything reported as `error` already passes on `main`, so an error here is
 * a regression introduced by the change under review.
 * Everything reported as `warn` is debt the repository already carries (see the
 * comments below): visible, but it does not block CI.
 */
export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/coverage/**',
      '**/storybook-static/**',
      '**/.vitepress/cache/**',
      'pnpm-lock.yaml'
    ]
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,
  // `flat/recommended` reports every eslint-plugin-vue rule at `warn`, the
  // formatting ones included (indentation, attributes per line). They stay at
  // `warn` until the repository is reformatted in one pass.
  ...vue.configs['flat/recommended'],

  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      // TypeScript already checks that identifiers exist, and does it better
      // than the core rule (typescript-eslint recommends turning it off).
      'no-undef': 'off',
      // An argument prefixed with `_` is unused on purpose (a signature imposed
      // by a callback); so is a key dropped through `...rest`.
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true }
      ]
    }
  },

  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: {
        parser: typescriptParser,
        ecmaVersion: 'latest',
        sourceType: 'module',
        extraFileExtensions: ['.vue']
      }
    }
  },

  // ---------------------------------------------------------------------------
  // Known debt: these rules are right, but the repository does not pass them
  // yet. The counts are the ones measured when PR #553 was opened.
  // ---------------------------------------------------------------------------
  {
    rules: {
      // 164 occurrences, mostly in web-components and the oldest components.
      // To be typed component by component.
      '@typescript-eslint/no-explicit-any': 'warn',
      // 17 occurrences: ternaries used as statements (`cond ? a = 1 : a = 2`).
      // To be rewritten as `if/else` as the files get touched.
      '@typescript-eslint/no-unused-expressions': 'warn'
    }
  },

  // ---------------------------------------------------------------------------
  // Design system conventions
  // ---------------------------------------------------------------------------
  {
    files: ['packages/components/**/*.vue'],
    rules: {
      // All of a component's CSS lives in packages/theme/src/puik-<name>.css:
      // a <style> block in an SFC bypasses the theme and is not published with
      // it. No component has one today.
      'vue/no-restricted-block': [
        'error',
        {
          element: 'style',
          message:
            'No <style> in a component: CSS belongs in packages/theme/src/puik-<name>.css.'
        }
      ]
    }
  },
  {
    files: ['packages/**/*.vue', 'packages/**/*.ts'],
    rules: {
      // Colours are CSS variables defined in packages/theme/src/theme.css.
      // A hardcoded hex value escapes the theme and the colour modes.
      // 4 occurrences today, hence `warn`.
      'no-restricted-syntax': [
        'warn',
        {
          selector:
            'Literal[value=/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/]',
          message:
            'No hardcoded hex colour: use a CSS variable from packages/theme/src/theme.css.'
        }
      ],
      'vue/no-restricted-syntax': [
        'warn',
        {
          selector:
            'VLiteral[value=/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/]',
          message:
            'No hardcoded hex colour: use a CSS variable from packages/theme/src/theme.css.'
        }
      ]
    }
  },
  {
    // A web component wrapper built with Vue's own `defineCustomElement`
    // skips the defaults PUIK gives Vue's compile-time flags: a consumer
    // without the Vue plugin gets a production build that renders nothing
    // (`ReferenceError: __VUE_PROD_DEVTOOLS__ is not defined`, issue #582).
    files: ['packages/web-components/components/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'vue',
              importNames: ['defineCustomElement'],
              message:
                "Import defineCustomElement from '../utils/defineCustomElement': it sets the defaults of Vue's compile-time flags first."
            }
          ]
        }
      ]
    }
  },

  // ---------------------------------------------------------------------------
  // Per-location exceptions
  // ---------------------------------------------------------------------------
  {
    // Components internal to the documentation site: these are pages, not
    // published components, and their names follow the site's sections.
    files: ['docs/**/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off'
    }
  },
  {
    // CommonJS files (Hygen generator, tooling configuration).
    files: ['**/*.cjs'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: globals.node
    }
  }
];
