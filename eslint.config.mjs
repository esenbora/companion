import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt({
    ignores: ['node_modules', '.output', 'dist', '.nuxt', 'content'],
    files: ['**/*.{js,ts,vue}'],
    rules: {
        'no-console': 'off',
        'vue/multi-word-component-names': 'off',
        'vue/no-v-html': 'off',
        'vue/attribute-hyphenation': ['warn', 'never'],
        'vue/require-default-prop': 'off',
        'sort-imports': [
            'error',
            {
                ignoreCase: true,
                ignoreDeclarationSort: true,
                ignoreMemberSort: false,
                memberSyntaxSortOrder: ['none', 'all', 'multiple', 'single'],
            },
        ],
        quotes: ['error', 'single', { avoidEscape: true }],
        'arrow-body-style': ['warn', 'as-needed'],
        'no-dupe-keys': 'warn',
        'no-undef': 'warn',
        'prefer-const': 'warn',
        'no-unreachable': 'warn',
        'no-empty': ['warn', { allowEmptyCatch: true }],
        'no-extra-semi': 'warn',
        'vue/no-unused-components': 'warn',
    },
});
