import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  // Resolves the "@/*" path alias from tsconfig so tests import like app code.
  plugins: [tsconfigPaths()],
  test: {
    environment: "node",
    include: ["**/*.test.ts"],
    // Pin a non-UTC timezone so date-formatting tests catch off-by-one bugs.
    // The code parses dates as UTC; this proves it stays correct anywhere.
    env: { TZ: "Pacific/Kiritimati" },
  },
});
