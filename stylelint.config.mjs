export default {
  extends: ['stylelint-config-standard'],

  ignoreFiles: ['**/node_modules/**', '**/dist/**', '**/coverage/**'],

  rules: {
    'color-hex-length': 'short',
    'color-named': 'never',

    'selector-class-pattern': '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$',

    'selector-id-pattern': '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$',

    'custom-property-pattern': '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$',

    'keyframes-name-pattern': '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$',

    // Compatibilidad con Tailwind CSS
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: [
          'tailwind',
          'apply',
          'theme',
          'source',
          'utility',
          'variant',
          'custom-variant',
          'reference',
          'config',
          'plugin',
          'screen',
        ],
      },
    ],
  },
};
