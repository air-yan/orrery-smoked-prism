import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";
import obsidianmd from "eslint-plugin-obsidianmd";

const SENTENCE_CASE_OPTS = {
  brands: [
    "Orrery",
    "Smoked Prism",
    "Orrery Desktop",
    "Obsidian",
    "BRAT",
    "WebGL2",
    "GitHub",
    "CSS",
    "HUD",
    "KPI",
    "Wiki",
    "Canvas",
    "Astrolabe",
  ],
  acronyms: [
    "UI",
    "HUD",
    "KPI",
    "SVG",
    "URL",
    "API",
    "CSS",
    "HTML",
    "DOM",
    "AI",
    "CODE",
    "PARA",
    "MOC",
    "2D",
    "PNG",
  ],
};

export default defineConfig([
  globalIgnores(["node_modules", "eslint.config.mjs", "main.js", "scripts/**", "tests/**"]),
  ...obsidianmd.configs.recommended,
  {
    files: ["src/prism-core.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.browser,
        ...globals.commonjs,
      },
    },
    rules: {
      "obsidianmd/ui/sentence-case": ["warn", SENTENCE_CASE_OPTS],
    },
  },
  {
    files: ["src/**/*.ts"],
    extends: [...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      "obsidianmd/ui/sentence-case": ["warn", SENTENCE_CASE_OPTS],
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
  {
    files: ["manifest.json"],
    rules: {
      "obsidianmd/validate-manifest": ["error", { checkId: true }],
    },
  },
]);
