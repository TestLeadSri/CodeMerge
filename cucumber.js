module.exports = {
  default: {
    paths: ["Features/**/*.feature"],
    requireModule: ["tsx/cjs"],
    require: ["StepDefinition/**/*.ts"],
    format: [
      "progress",
      "html:cucumber-report/index.html",
      "allure-cucumberjs/reporter"
    ],
    formatOptions: {
      resultsDir: "allure-results"
    }
  }
};
