import { defineConfig } from "@leadconnector/vite-tanstack-config";

export default defineConfig({
  devServerBridge: { errorCollector: false },
  nitro: {
    preset: "vercel",
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});