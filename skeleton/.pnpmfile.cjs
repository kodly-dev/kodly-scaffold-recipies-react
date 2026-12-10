// Hey API uses the JavaScript compiler API, which TypeScript 7 no longer ships.
// Keep its compiler private; the application and type-aware lint use TypeScript 7.
module.exports = {
  hooks: {
    /** @param {{name?: string, version?: string, dependencies?: Record<string, string>, peerDependencies?: Record<string, string>}} pkg */
    readPackage(pkg) {
      if (pkg.name === "@hey-api/openapi-ts" && pkg.version === "0.99.0") {
        if (pkg.peerDependencies) delete pkg.peerDependencies.typescript;
        pkg.dependencies = { ...pkg.dependencies, typescript: "6.0.3" };
      }
      return pkg;
    },
  },
};
