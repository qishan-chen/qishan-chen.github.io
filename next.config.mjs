import { cpSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

// Serve the worker and font/decoder assets from the same release as the viewer.
const require = createRequire(import.meta.url);
const pdfjs = dirname(require.resolve("pdfjs-dist/package.json"));
for (const file of ["cmaps", "standard_fonts", "wasm", "LICENSE"]) {
  cpSync(join(pdfjs, file), join("public/pdfjs", file), { recursive: true });
}
cpSync(join(pdfjs, "legacy/build/pdf.worker.min.mjs"), "public/pdfjs/pdf.worker.min.js");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
