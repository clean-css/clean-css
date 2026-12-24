// inherit has its own handling, see has-inherit.js
var CSS_WIDE_KEYWORDS = ['initial', 'revert', 'revert-layer', 'unset'];

function hasCssWideKeyword(property) {
  for (var i = property.value.length - 1; i >= 0; i--) {
    if (CSS_WIDE_KEYWORDS.indexOf(property.value[i][1]) > -1) { return true; }
  }

  return false;
}

module.exports = hasCssWideKeyword;
