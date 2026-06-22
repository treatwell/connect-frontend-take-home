const esbuild = require("esbuild");

module.exports = {
  process(sourceText, sourcePath) {
    const loader = sourcePath.endsWith(".tsx") || sourcePath.endsWith(".jsx") ? "tsx" : "ts";

    const result = esbuild.transformSync(sourceText, {
      format: "cjs",
      jsx: "automatic",
      loader,
      sourcemap: "inline",
      target: "es2022",
    });

    return {
      code: result.code,
      map: result.map,
    };
  },
};
