var tidyRules = require('./tidy-rules');

var Marker = require('../../tokenizer/marker');
var split = require('../../utils/split');

var NESTING_SELECTOR = '&';
var QUOTE_OR_ESCAPE_PATTERN = /['"\\]/;
var RELATION_PREFIX_PATTERN = /^\s*[>+~]/;

function tidyNestedRules(rules, options, warnings) {
  var tidied = [];
  var i, l;

  for (i = 0, l = rules.length; i < l; i++) {
    tidied = tidied.concat(tidySelectorList(rules[i], options, warnings));
  }

  return tidied;
}

function tidySelectorList(rule, options, warnings) {
  // a quoted or escaped comma is not a separator, e.g. &[data-name="a,b"] or .a\,b
  var selectors = QUOTE_OR_ESCAPE_PATTERN.test(rule[1]) ? [rule[1]] : split(rule[1], Marker.COMMA);
  var tidied = [];
  var i, l;

  for (i = 0, l = selectors.length; i < l; i++) {
    tidied = tidied.concat(tidySelector([rule[0], selectors[i].trim(), rule[2]], options, warnings));
  }

  if (tidied.length === 0) {
    return [];
  }

  rule[1] = tidied
    .map(function(scope) { return scope[1]; })
    .filter(function(selector, index, all) { return all.indexOf(selector) == index; })
    .join(Marker.COMMA);

  return [rule];
}

function tidySelector(rule, options, warnings) {
  // only a nested selector can start with a relation, e.g. > a
  var isRelative = RELATION_PREFIX_PATTERN.test(rule[1]);
  var tidied;

  if (isRelative) {
    rule[1] = NESTING_SELECTOR + rule[1];
  }

  tidied = tidyRules(
    [rule],
    !options.compatibility.selectors.ie7Hack,
    options.compatibility.selectors.adjacentSpace,
    options.format,
    warnings
  );

  if (isRelative && tidied.length > 0) {
    tidied[0][1] = tidied[0][1].substring(NESTING_SELECTOR.length).trim();
  }

  return tidied;
}

module.exports = tidyNestedRules;
