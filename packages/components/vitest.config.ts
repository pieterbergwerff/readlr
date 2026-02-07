import react from "@vitejs/plugin-react";
import { mergeConfig } from "vitest/config";
import baseConfig from "@readlr/config/vitest";

export default mergeConfig(baseConfig, {
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test-setup.ts"],
  },
});
