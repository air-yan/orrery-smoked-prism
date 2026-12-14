import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";
import globals from "globals";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig([
  globalIgnores(["node_modules", "eslint.config.mjs"]),
  ...obsidianmd.configs.recommended,
  {
    files: ["main.js"],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.browser,
        ...globals.commonjs,
      },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      ...obsidianmd.ruleConfigs.recommendedTypeChecked,
      "@typescript-eslint/no-misused-promises": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-argument": "off",
      "@typescript-eslint/no-unsafe-call": "off",
      "@typescript-eslint/no-unsafe-return": "off",
      "@typescript-eslint/no-require-imports": "off",
      "@typescript-eslint/restrict-template-expressions": "off",
      "@typescript-eslint/no-base-to-string": "off",
      "obsidianmd/ui/sentence-case": [
        "warn",
        {
          brands: [
            "Orrery",
            "Smoked Prism",
            "Obsidian",
            "BRAT",
            "WebGL2",
            "GitHub",
            "CSS",
            "HUD",
            "KPI",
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
          ],
        },
      ],
    },
  },
  {
    files: ["manifest.json"],
    rules: {
      "obsidianmd/validate-manifest": ["error", { checkId: true }],
    },
  },
]);
