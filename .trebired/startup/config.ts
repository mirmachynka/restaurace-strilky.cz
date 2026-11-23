import { defineConfig } from "@trebired/startup/config";

export default defineConfig({
    forVersion: "0.9.0",
    presets: {
      use: ["@trebired/configs/startup/preset_01"],
    },
    lifecycle: {
      shutdownTimeoutMs: 5000,
    },
    requirements: {
      ports: [
        {
          checkAvailable: true,
          defaultValue: 3000,
          env: "PORT",
          host: "127.0.0.1",
        },
      ],
    },
});
