import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import reactPlugin from '@eslint-react/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import fsdEslintConfig from '@zh2s/eslint-config-fsd';
import globals from 'globals';

export default defineConfig([
    globalIgnores(['dist']),
    tseslint.configs.recommended,
    reactPlugin.configs['recommended-typescript'],
    reactHooks.configs.flat.recommended,
    fsdEslintConfig.flatConfig,
    eslintPluginPrettierRecommended,
    eslintConfigPrettier,
    {
        files: ['**/*.{ts,tsx}'],
        extends: [js.configs.recommended],
        plugins: {
            js,
        },
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
        rules: {
            semi: ['off', 'always'],
            'no-unused-vars': 'off',
            'no-redeclare': 'off',
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['@siburkit/inputs'],
                            message:
                                'Импорт из "@siburkit/inputs" запрещён. Используйте "@sibur/dsr-inputs" вместо этого.',
                        },
                    ],
                },
            ],
            'import-x/no-internal-modules': "off",
            'boundaries/dependencies': "off",
            '@eslint-react/no-use-context': "off",
            'react-hooks/exhaustive-deps': "off",
            '@eslint-react/set-state-in-effect': "off",
            'react-hooks/set-state-in-effect': "off",
            '@eslint-react/exhaustive-deps': "off",
            'react-hooks/refs': 0,
            'prettier/prettier': "off",
            '@typescript-eslint/no-explicit-any': 0,
            '@typescript-eslint/ban-ts-comment': 0,
            'no-console': [1, { allow: ['error', 'groupCollapsed', 'groupEnd', 'info'] }],
            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_',
                },
            ],
        },
    },
]);
