var mergeAdjacent = require('./merge-adjacent');
var mergeMediaQueries = require('./merge-media-queries');
var mergeNonAdjacentByBody = require('./merge-non-adjacent-by-body');
var mergeNonAdjacentBySelector = require('./merge-non-adjacent-by-selector');
var reduceNonAdjacent = require('./reduce-non-adjacent');
var removeDuplicateFontAtRules = require('./remove-duplicate-font-at-rules');
var removeDuplicateMediaQueries = require('./remove-duplicate-media-queries');
var removeDuplicates = require('./remove-duplicates');
var removeUnusedAtRules = require('./remove-unused-at-rules');
var restructure = require('./restructure');

var optimizeProperties = require('./properties/optimize');

var OptimizationLevel = require('../../options/optimization-level').OptimizationLevel;

var Token = require('../../tokenizer/token');

function removeEmpty(tokens) {
  for (var i = 0, l = tokens.length; i < l; i++) {
    var token = tokens[i];
    var isEmpty = false;

    switch (token[0]) {
    case Token.RULE:
      isEmpty = token[1].length === 0 || token[2].length === 0;
      break;
    case Token.NESTED_BLOCK:
      removeEmpty(token[2]);
      isEmpty = token[2].length === 0;
      break;
    case Token.AT_RULE:
      isEmpty = token[1].length === 0;
      break;
    case Token.AT_RULE_BLOCK:
      isEmpty = token[2].length === 0;
    }

    if (isEmpty) {
      tokens.splice(i, 1);
      i--;
      l--;
    }
  }
}

function recursivelyOptimizeBlocks(tokens, context) {
  for (var i = 0, l = tokens.length; i < l; i++) {
    var token = tokens[i];

    if (token[0] == Token.NESTED_BLOCK) {
      var isKeyframes = /@(-moz-|-o-|-webkit-)?keyframes/.test(token[1][0][1]);
      level2Optimize(token[2], context, !isKeyframes);
    }
  }
}

function recursivelyOptimizeProperties(tokens, context) {
  for (var i = 0, l = tokens.length; i < l; i++) {
    var token = tokens[i];

    switch (token[0]) {
    case Token.RULE:
      if (!hasNestedRules(token)) {
        optimizeProperties(token[2], true, true, context);
      }
      break;
    case Token.NESTED_BLOCK:
      recursivelyOptimizeProperties(token[2], context);
    }
  }
}

function hasNestedRules(token) {
  switch (token[0]) {
  case Token.RULE:
    return token[2].some(isNestedRule);
  case Token.AT_RULE_BLOCK:
    // e.g. @scope (.a){.b{...}}, but not @page{@top-center{...}}
    return token[2].some(isRule);
  case Token.NESTED_BLOCK:
    return token[2].some(hasNestedRules);
  default:
    return false;
  }
}

function isRule(token) {
  return token[0] == Token.RULE;
}

function isNestedRule(token) {
  return isRule(token) || token[0] == Token.AT_RULE_BLOCK;
}

// Properties of nested rules are not taken into account when merging or moving rules,
// so tokens with nested rules stay where they are, and nothing is moved over them.
function optimizeBetweenNestedRules(tokens, callback) {
  var optimized = [];
  var group = [];
  var i, l;

  if (!tokens.some(hasNestedRules)) {
    callback(tokens);
    return;
  }

  for (i = 0, l = tokens.length; i <= l; i++) {
    if (i < l && !hasNestedRules(tokens[i])) {
      group.push(tokens[i]);
      continue;
    }

    callback(group);
    optimized = optimized.concat(group, i < l ? [tokens[i]] : []);
    group = [];
  }

  tokens.length = 0;
  for (i = 0, l = optimized.length; i < l; i++) {
    tokens.push(optimized[i]);
  }
}

function mergeRules(tokens, context, withRestructuring) {
  var levelOptions = context.options.level[OptimizationLevel.Two];

  if (levelOptions.removeDuplicateRules) {
    removeDuplicates(tokens, context);
  }

  if (levelOptions.mergeAdjacentRules) {
    mergeAdjacent(tokens, context);
  }

  if (levelOptions.reduceNonAdjacentRules) {
    reduceNonAdjacent(tokens, context);
  }

  if (levelOptions.mergeNonAdjacentRules && levelOptions.mergeNonAdjacentRules != 'body') {
    mergeNonAdjacentBySelector(tokens, context);
  }

  if (levelOptions.mergeNonAdjacentRules && levelOptions.mergeNonAdjacentRules != 'selector') {
    mergeNonAdjacentByBody(tokens, context);
  }

  if (levelOptions.restructureRules && levelOptions.mergeAdjacentRules && withRestructuring) {
    restructure(tokens, context);
    mergeAdjacent(tokens, context);
  }

  if (levelOptions.restructureRules && !levelOptions.mergeAdjacentRules && withRestructuring) {
    restructure(tokens, context);
  }
}

function level2Optimize(tokens, context, withRestructuring) {
  var levelOptions = context.options.level[OptimizationLevel.Two];
  var level2Plugins = context.options.plugins.level2Block;
  var i;

  recursivelyOptimizeBlocks(tokens, context);
  recursivelyOptimizeProperties(tokens, context);

  optimizeBetweenNestedRules(tokens, function(group) {
    mergeRules(group, context, withRestructuring);
  });

  if (levelOptions.removeDuplicateFontRules) {
    removeDuplicateFontAtRules(tokens, context);
  }

  if (levelOptions.removeDuplicateMediaBlocks) {
    optimizeBetweenNestedRules(tokens, function(group) {
      removeDuplicateMediaQueries(group, context);
    });
  }

  if (levelOptions.removeUnusedAtRules) {
    removeUnusedAtRules(tokens, context);
  }

  if (levelOptions.mergeMedia) {
    optimizeBetweenNestedRules(tokens, function(group) {
      var reduced = mergeMediaQueries(group, context);

      for (i = reduced.length - 1; i >= 0; i--) {
        level2Optimize(reduced[i][2], context, false);
      }
    });
  }

  for (i = 0; i < level2Plugins.length; i++) {
    level2Plugins[i](tokens);
  }

  if (levelOptions.removeEmpty) {
    removeEmpty(tokens);
  }

  return tokens;
}

module.exports = level2Optimize;
