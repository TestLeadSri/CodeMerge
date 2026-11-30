module.exports = {
  default: {
    paths: ["Features/**/*.feature"],
    requireModule: ["tsx/cjs"],
    require: ["StepDefinition/**/*.ts"],
    format: ["progress", "html:cucumber-report.html"]
  }
};

