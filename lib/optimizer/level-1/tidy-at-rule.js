var LAYER_PATTERN = /^@layer /i;

function tidyAtRule(value) {
  var tidied = value
    .replace(/\s+/g, ' ')
    .replace(/url\(\s+/g, 'url(')
    .replace(/\s+\)/g, ')')
    .trim();

  return LAYER_PATTERN.test(tidied) ? tidied.replace(/\s*,\s*/g, ',') : tidied;
}

module.exports = tidyAtRule;
