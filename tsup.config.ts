import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "tokens/index": "src/tokens/index.ts",
    "pieces/index": "src/pieces/index.ts",
    "board/index": "src/board/index.ts",
    "ui/index": "src/ui/index.ts",
    "patterns/index": "src/patterns/index.ts",
  },
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom", "react/jsx-runtime"],
  treeshake: true,
  splitting: true,
  esbuildOptions(options) {
    options.jsx = "automatic";
  },
});
