import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig([
  globalIgnores(["node_modules", "eslint.config.mjs"]),
  ...obsidianmd.configs.recommended,
  {
    files: ["main.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.browser,
        ...globals.commonjs,
      },
    },
    rules: {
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
