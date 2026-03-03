import js from "@eslint/js";
import json from "@eslint/json";
import { defineConfig } from "eslint/config";
import importPlugin from "eslint-plugin-import";
import eslintPluginPrettier from "eslint-plugin-prettier";

export default defineConfig([
  {
    files: ["**/*.{js,jsx}"],
    plugins: { js, prettier: eslintPluginPrettier, import: importPlugin },
    extends: ["js/recommended"],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      "prettier/prettier": [
        "error",
        {
          endOfLine: "auto",
        },
      ],
      "import/no-unresolved": "error",
      semi: ["error", "always"],
      "max-len": [
        "error",
        {
          code: 80,
          ignoreUrls: true,
          ignorePattern: "^import\\s.+\\sfrom\\s.+;$",
          ignoreStrings: false,
          ignoreTemplateLiterals: false,
          ignoreTrailingComments: false,
        },
      ],
      "no-undef": "error",
      "no-unused-vars": "error",
      "comma-dangle": [
        "error",
        {
          arrays: "always-multiline",
          objects: "always-multiline",
          imports: "always-multiline",
          exports: "always-multiline",
          functions: "always-multiline",
        },
      ],
      "import/order": [
        "error",
        {
          groups: ["builtin", "external", "internal"],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],
    },
  },
  {
    files: ["**/*.json"],
    plugins: { json },
    language: "json/json",
    extends: ["json/recommended"],
  },
]);
