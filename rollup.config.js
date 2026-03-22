export default [
  // ✅ ESM build (npm)
  {
    input: "src/index.js",
    output: {
      file: "dist/chaistrap.esm.js",
      format: "es"
    }
  },

  // ✅ UMD build (CDN)
  {
    input: "src/index.js",
    output: {
      file: "dist/chaistrap.umd.js",
      format: "umd",
      name: "chaistrap" // global variable
    }
  }
];