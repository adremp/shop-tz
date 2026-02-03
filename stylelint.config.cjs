module.exports = {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-prettier-scss'],
  plugins: ['stylelint-scss'],
  rules: {
    'scss/at-import-partial-extension': 'always',
    'scss/selector-no-redundant-nesting-selector': true,
    'selector-class-pattern': null,
    'no-descending-specificity': null
  }
};
