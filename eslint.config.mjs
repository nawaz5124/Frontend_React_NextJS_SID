

module.exports = {
  extends: ['next/core-web-vitals', 'eslint:recommended'],
  settings: {
    'import/resolver': {
      alias: {
        map: [
          ['@components', './src/components'],
          ['@content', './src/content'],
          ['@styles', './src/styles'],
          ['@images', './public/images'],
        ],
        extensions: ['.js', '.jsx', '.json'],
      },
    },
  },
  rules: {
    'import/order': [
      'error',
      {
        groups: [['builtin', 'external'], 'internal', ['sibling', 'parent'], 'index', 'object', 'type'],
        pathGroups: [
          {
            pattern: '@{components,content,styles,images}/*',
            group: 'internal',
          },
        ],
        pathGroupsExcludedImportTypes: ['builtin'],
        'newlines-between': 'always',
        alphabetize: { order: 'asc', caseInsensitive: true },
      },
    ],
  },
};