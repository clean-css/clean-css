function tidyAtRule(value) {
  var tidied = value
    .replace(/\s+/g, ' ')
    .replace(/url\(\s+/g, 'url(')
    .replace(/\s+\)/g, ')')
    .trim();

  return tidied.indexOf('@layer ') === 0 ? tidied.replace(/\s*,\s*/g, ',') : tidied;
}

module.exports = tidyAtRule;
