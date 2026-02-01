module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'unicorn'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:unicorn/recommended',
  ],
  rules: {
    // правила RS School / твои предпочтения
    'no-console': 'off', // разрешаем console.log
    '@typescript-eslint/no-explicit-any': 'error', // запрещаем any
    'unicorn/prevent-abbreviations': 'off', // отключаем строгие сокращения
    'unicorn/filename-case': [
      'error',
      {
        case: 'kebabCase',
      },
    ],
  },
};
