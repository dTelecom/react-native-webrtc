import stylistic from '@stylistic/eslint-plugin';
import typescript from '@typescript-eslint/eslint-plugin';
import parser from '@typescript-eslint/parser';
import importX from 'eslint-plugin-import-x';

export default [
    {
        ignores: [
            'examples/**', 'lib/**', 'scripts/**', 'src/vendor/**', 'tools/**',
            'metro.*.js', 'react-native.config.js', 'eslint.config.mjs'
        ]
    },
    {
        files: [ 'src/**/*.{ts,tsx}' ],
        languageOptions: { parser },
        plugins: { '@typescript-eslint': typescript, '@stylistic': stylistic, 'import-x': importX },
        rules: {
            // Preserve the effective rules of the previous recommended presets.
            '@typescript-eslint/adjacent-overload-signatures': 'error',
            '@typescript-eslint/no-wrapper-object-types': 'error',
            '@typescript-eslint/no-unsafe-function-type': 'error',
            '@typescript-eslint/no-empty-object-type': 'error',
            '@typescript-eslint/no-array-constructor': 'error',
            '@typescript-eslint/no-empty-function': 'error',
            '@typescript-eslint/no-extra-non-null-assertion': 'error',
            '@stylistic/no-extra-semi': 'error',
            '@typescript-eslint/no-inferrable-types': 'error',
            'no-loss-of-precision': 'error',
            '@typescript-eslint/no-misused-new': 'error',
            '@typescript-eslint/no-namespace': 'error',
            '@typescript-eslint/no-non-null-asserted-optional-chain': 'error',
            '@typescript-eslint/no-non-null-assertion': 'warn',
            '@typescript-eslint/no-this-alias': 'error',
            '@typescript-eslint/no-unnecessary-type-constraint': 'error',
            '@typescript-eslint/no-unused-vars': [ 'warn', { caughtErrors: 'none' } ],
            '@typescript-eslint/no-var-requires': 'error',
            '@typescript-eslint/prefer-as-const': 'error',
            '@typescript-eslint/prefer-namespace-keyword': 'error',
            '@typescript-eslint/triple-slash-reference': 'error',
            'for-direction': 'error',
            'no-async-promise-executor': 'error',
            'no-case-declarations': 'error',
            'no-class-assign': 'error',
            'no-compare-neg-zero': 'error',
            'no-cond-assign': 'error',
            'no-constant-condition': 'error',
            'no-control-regex': 'error',
            'no-debugger': 'error',
            'no-delete-var': 'error',
            'no-dupe-else-if': 'error',
            'no-duplicate-case': 'error',
            'no-empty': 'error',
            'no-empty-character-class': 'error',
            'no-empty-pattern': 'error',
            'no-ex-assign': 'error',
            'no-extra-boolean-cast': 'error',
            'no-fallthrough': 'error',
            'no-global-assign': 'error',
            'no-inner-declarations': 'error',
            'no-invalid-regexp': 'error',
            'no-irregular-whitespace': 'error',
            'no-misleading-character-class': 'error',
            'no-nonoctal-decimal-escape': 'error',
            'no-octal': 'error',
            'no-prototype-builtins': 'error',
            'no-regex-spaces': 'error',
            'no-self-assign': 'error',
            'no-shadow-restricted-names': 'error',
            'no-sparse-arrays': 'error',
            'no-unexpected-multiline': 'error',
            'no-unsafe-finally': 'error',
            'no-unsafe-optional-chaining': 'error',
            'no-unused-labels': 'error',
            'no-useless-backreference': 'error',
            'no-useless-catch': 'error',
            'no-useless-escape': 'error',
            'no-var': 'error',
            'no-with': 'error',
            'prefer-const': 'error',
            'prefer-rest-params': 'error',
            'prefer-spread': 'error',
            'require-yield': 'error',
            'use-isnan': 'error',

            'arrow-body-style': [
                'error',
                'as-needed',
                { requireReturnForObjectLiteral: true }
            ],
            'array-bracket-spacing': [
                'error',
                'always',
                { 'objectsInArrays': true }
            ],
            'arrow-parens': [ 'error', 'as-needed' ],
            'block-spacing': [ 'error', 'always' ],
            'brace-style': 'error',
            'curly': 'error',
            'eqeqeq': 'error',
            'import-x/no-duplicates': 'error',
            'import-x/order': [ 'error', {
                'alphabetize': {
                    'order': 'asc'
                },
                'groups': [ [ 'builtin', 'external' ], 'parent', 'sibling', 'index' ],
                'newlines-between': 'always'
            } ],
            'indent': [
                'error',
                4,
                { 'SwitchCase': 1 }
            ],
            'keyword-spacing': 'error',
            'max-len': [ 'error', 120 ],
            'no-mixed-spaces-and-tabs': 'error',
            'no-multiple-empty-lines': 'error',
            'no-nested-ternary': 'error',
            'no-trailing-spaces': 'error',
            'object-curly-spacing': [ 'error', 'always' ],
            'padded-blocks': [ 'error', 'never' ],
            'padding-line-between-statements': [
                'error',
                { blankLine: 'always', prev: [ 'const', 'let', 'var' ], next: '*' },
                { blankLine: 'any', prev: [ 'const', 'let', 'var' ], next: [ 'const', 'let', 'var' ] },
                { blankLine: 'always', prev: '*', next: 'return' },
                { blankLine: 'always', prev: '*', next: 'block-like' },
                { blankLine: 'always', prev: 'block-like', next: '*' },
            ],
            'quotes': [ 'error', 'single' ],
            'semi': [ 'error', 'always' ],
            'space-before-blocks': 'error',
            'spaced-comment': 'error',
        }
    }
];
