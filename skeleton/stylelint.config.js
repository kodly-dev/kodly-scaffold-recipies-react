export default {
  extends: ["stylelint-config-standard"],
  plugins: ["stylelint-declaration-strict-value"],
  rules: {
    "at-rule-prelude-no-invalid": [
      true,
      {
        ignoreAtRules: [
          "apply",
          "theme",
          "custom-variant",
          "utility",
          "variant",
          "source",
          "plugin",
          "config",
          "reference",
        ],
      },
    ],
    "at-rule-no-unknown": [
      true,
      {
        ignoreAtRules: [
          "theme",
          "utility",
          "variant",
          "custom-variant",
          "apply",
          "source",
          "plugin",
          "config",
          "reference",
        ],
      },
    ],
    "import-notation": "string",
    "scale-unlimited/declaration-strict-value": [
      ["/color$/", "fill", "stroke"],
      {
        ignoreValues: [
          "inherit",
          "initial",
          "unset",
          "revert",
          "transparent",
          "currentColor",
          "none",
        ],
        ignoreFunctions: false,
        disableFix: true,
      },
    ],
  },
};
