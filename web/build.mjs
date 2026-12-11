import { copyFile } from "node:fs/promises";
import { build } from "esbuild";

await build({
  entryPoints: ["src/app.jsx"],
  outdir: "dist",
  bundle: true,
  minify: true,
  target: "es2020",
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
});
await copyFile("index.html", "dist/index.html");
