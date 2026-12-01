export default {
  '*.{ts,tsx,js,jsx}': ['eslint --fix --max-warnings 0', 'prettier --write'],

  '*.css': ['stylelint --fix', 'prettier --write'],

  '*.{html,json,md,yml,yaml}': ['prettier --write'],
};
