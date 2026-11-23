import { defineConfig } from "@trebired/code-discipline";

export default defineConfig({
    forVersion: "8.0.0",
    presets: {
      use: ["@trebired/configs/code-discipline/preset_01"],
    },
    rules: {
      bannedPatterns: {
        patterns: [
          { value: "restaurace-strilky.cz", allowedFiles: ["package.json"] },
        ],
      },
    },
});
