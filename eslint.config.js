// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    // TypeScript already verifies imports (npm run typecheck). The ESLint resolver
    // fails on the "@/..." aliases in some folder paths, so that rule is off.
    rules: { 'import/no-unresolved': 'off' },
  },
]);
