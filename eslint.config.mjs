import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import vue from 'eslint-plugin-vue';
import globals from 'globals';
import typescriptParser from '@typescript-eslint/parser';

/**
 * Palier 1 des règles de lint.
 *
 * Tout ce qui est en `error` passe au vert sur `main` : une erreur signalée ici
 * est une régression introduite par la modification en cours.
 * Tout ce qui est en `warn` signale une dette déjà présente dans le dépôt
 * (voir les commentaires ci-dessous) : visible, mais ne bloque pas la CI.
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
  // `flat/recommended` place toutes les règles d'eslint-plugin-vue en `warn`,
  // y compris les règles de mise en forme (indentation, attributs par ligne).
  // Elles restent en `warn` tant que le dépôt n'a pas été reformaté en une fois.
  ...vue.configs['flat/recommended'],

  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      // TypeScript vérifie déjà l'existence des identifiants, et le fait mieux
      // que la règle core (recommandation officielle de typescript-eslint).
      'no-undef': 'off',
      // Un argument préfixé `_` est inutilisé volontairement (signature imposée
      // par un callback) ; une clé écartée par `...rest` l'est aussi.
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
  // Dette connue : ces règles sont justes, mais le dépôt ne passe pas encore.
  // Le compteur indiqué est celui mesuré à l'ouverture de la PR #553.
  // ---------------------------------------------------------------------------
  {
    rules: {
      // 158 occurrences, surtout dans web-components et les composants les plus
      // anciens. À typer composant par composant.
      '@typescript-eslint/no-explicit-any': 'warn',
      // 17 occurrences : des ternaires utilisés comme instruction
      // (`cond ? a = 1 : a = 2`). À réécrire en `if/else` au fil des passages.
      '@typescript-eslint/no-unused-expressions': 'warn'
    }
  },

  // ---------------------------------------------------------------------------
  // Conventions du design system
  // ---------------------------------------------------------------------------
  {
    files: ['packages/components/**/*.vue'],
    rules: {
      // Tout le CSS d'un composant vit dans packages/theme/src/puik-<nom>.css :
      // un bloc <style> dans un SFC court-circuite le thème et n'est pas
      // publié avec lui. Aucun composant n'en a aujourd'hui.
      'vue/no-restricted-block': [
        'error',
        {
          element: 'style',
          message:
            'Pas de <style> dans un composant : le CSS va dans packages/theme/src/puik-<nom>.css.'
        }
      ]
    }
  },
  {
    files: ['packages/**/*.vue', 'packages/**/*.ts'],
    rules: {
      // Les couleurs sont des variables CSS définies dans
      // packages/theme/src/theme.css. Une valeur hexadécimale en dur échappe
      // au thème et aux modes de couleur.
      // 8 occurrences aujourd'hui, d'où le `warn`.
      'no-restricted-syntax': [
        'warn',
        {
          selector:
            'Literal[value=/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/]',
          message:
            'Pas de couleur hexadécimale en dur : utiliser une variable CSS de packages/theme/src/theme.css.'
        }
      ],
      'vue/no-restricted-syntax': [
        'warn',
        {
          selector:
            'VLiteral[value=/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/]',
          message:
            'Pas de couleur hexadécimale en dur : utiliser une variable CSS de packages/theme/src/theme.css.'
        }
      ]
    }
  },

  // ---------------------------------------------------------------------------
  // Exceptions par emplacement
  // ---------------------------------------------------------------------------
  {
    // Composants internes au site de documentation : ce sont des pages, pas des
    // composants publiés, et leurs noms suivent ceux des sections du site.
    files: ['docs/**/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off'
    }
  },
  {
    // Fichiers CommonJS (générateur Hygen, configuration d'outils).
    files: ['**/*.cjs'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: globals.node
    }
  }
];
