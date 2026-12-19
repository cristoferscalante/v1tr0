import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  target: "node22",
  platform: "node",
  clean: true,
  sourcemap: false,
  // tsup deja como externas solo las dependencias de package.json; los alias (@/, next/server) se empaquetan.
});
