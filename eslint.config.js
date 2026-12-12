import js from "@eslint/js";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import importPlugin from "eslint-plugin-import";
import boundaries from "eslint-plugin-boundaries";
import tsParser from "@typescript-eslint/parser";
import prettier from "eslint-config-prettier";

export default [
    js.configs.recommended,
    prettier,

    {
        files: ["**/*.{js,jsx,ts,tsx}"],

        languageOptions: {
            parser: tsParser,
            ecmaVersion: 2020,
            sourceType: "module",
            parserOptions: {
                projectService: {
                    allowDefaultProject: ["*.js"],
                },
                tsconfigRootDir: import.meta.dirname,
            },
        },

        plugins: {
            react,
            "react-hooks": reactHooks,
            "jsx-a11y": jsxA11y,
            import: importPlugin,
            boundaries,
        },

        settings: {
            react: {
                version: "detect",
            },
            "boundaries/elements": [
                { type: "shared", pattern: "src/shared/*" },
                { type: "entities", pattern: "src/entities/*" },
                { type: "features", pattern: "src/features/*" },
                { type: "widgets", pattern: "src/widgets/*" },
                { type: "pages", pattern: "src/pages/*" },
                { type: "app", pattern: "src/app/*" },
            ],
        },

        rules: {
            ...react.configs.recommended.rules,
            ...reactHooks.configs.recommended.rules,
            ...jsxA11y.configs.recommended.rules,
            ...importPlugin.configs.recommended.rules,

            "react/react-in-jsx-scope": "off",
            "react/jsx-uses-react": "off",
            "import/no-unresolved": "off",
            "no-undef": "off",
            "no-unused-vars": "off",
            "react-hooks/refs": "off",
            "react/display-name": "off",
            "react-hooks/exhaustive-deps": "off",
            "react-hooks/set-state-in-effect": "off",
            "jsx-a11y/click-events-have-key-events": "off",
            "jsx-a11y/no-static-element-interactions": "off",
            "jsx-a11y/interactive-supports-focus": "off",

            // "boundaries/element-types": [
            //     "error",
            "boundaries/dependencies": [
                2,
                {
                    default: "disallow",
                    // rules: [
                    // { from: "features", allow: ["shared", "entities"] },
                    // { from: "entities", allow: ["shared"] },
                    // { from: "widgets", allow: ["shared", "features", "entities"] },
                    // { from: "pages", allow: ["widgets", "features", "entities", "shared"] },
                    //]
                    policies: [
                        {
                            from: { element: { type: "features" } },
                            allow: { to: { element: { type: ["shared", "entities"] } } },
                        },
                        {
                            from: { element: { type: "entities" } },
                            allow: { to: { element: { type: "shared" } } }
                        },
                        {
                            from: { element: { type: "widgets" } },
                            allow: { to: { element: { type: ["shared", "features", "entities"] } } },
                        },
                        {
                            from: { element: { type: "pages" } },
                            allow: { to: { element: { type: ["widgets", "features", "entities", "shared"] } } },
                        },
                    ],
                },
            ],
        },
    },
];