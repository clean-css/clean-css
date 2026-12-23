var vows = require('vows');
var optimizerContext = require('../../test-helper').optimizerContext;

vows.describe('merge non djacent by selector')
  .addBatch(
    optimizerContext('level 2 on', {
      'up': [
        '.one{color:red}.two{color:#fff}.one{font-weight:400}',
        '.one{color:red;font-weight:400}.two{color:#fff}'
      ],
      'down': [
        '.one{color:red}.two{font-weight:700}.one{font-weight:400}',
        '.two{font-weight:700}.one{color:red;font-weight:400}'
      ],
      'specificity #1': [
        '.block{color:red}div{color:#00f}.block{font-weight:400}',
        '.block{color:red;font-weight:400}div{color:#00f}',
      ],
      'specificity #2': [
        '#id{background:red}.block{background-color:#00f}#id{height:1rem}#id{background-color:#fff}',
        '#id{background:#fff;height:1rem}.block{background-color:#00f}'
      ],
      'inset': [
        '.modal{position:fixed}.full{inset:0}.modal{top:20px}',
        '.full{inset:0}.modal{position:fixed;top:20px}'
      ],
      'gap': [
        '.card{color:red}.wide{gap:10px}.card{column-gap:30px}',
        '.wide{gap:10px}.card{color:red;column-gap:30px}'
      ],
      'text-decoration': [
        '.link{color:red}.plain{text-decoration:none}.link{text-decoration-line:underline}',
        '.plain{text-decoration:none}.link{color:red;text-decoration-line:underline}'
      ],
      'grid-area with the same value': [
        '.one{color:red}.two{grid-area:2}.one{grid-row-end:2}',
        '.two{grid-area:2}.one{color:red;grid-row-end:2}'
      ],
      'all': [
        '.one{color:red}.two{all:unset}.one{margin:0}',
        '.one{color:red}.two{all:unset}.one{margin:0}'
      ],
      'logical and physical margin': [
        '.one{color:red}.two{margin-inline:0}.one{margin-left:5px}',
        '.two{margin-inline:0}.one{color:red;margin-left:5px}'
      ],
      'logical and physical border': [
        '.one{color:red}.two{border-left:1px solid red}.one{border-inline-start:3px solid #00f}',
        '.two{border-left:1px solid red}.one{color:red;border-inline-start:3px solid #00f}'
      ],
      'logical and physical border radius': [
        '.one{color:red}.two{border-top-left-radius:1px}.one{border-start-start-radius:9px}',
        '.two{border-top-left-radius:1px}.one{color:red;border-start-start-radius:9px}'
      ],
      'list-style': [
        '.one{color:red}.two{list-style:none}.one{list-style-position:inside}',
        '.two{list-style:none}.one{color:red;list-style-position:inside}'
      ],
      'white-space': [
        '.one{color:red}.two{white-space:nowrap}.one{text-wrap:balance}',
        '.two{white-space:nowrap}.one{color:red;text-wrap:balance}'
      ],
      'independent properties with a shorthand as a prefix': [
        '.one{color:red}.two{font-size:1px}.one{font-size-adjust:.5}',
        '.one{color:red;font-size-adjust:.5}.two{font-size:1px}'
      ],
      'border radius and side border': [
        '.one{color:red}.two{border-top:0}.one{border-top-left-radius:5px}',
        '.one{color:red;border-top-left-radius:5px}.two{border-top:0}'
      ],
      'unrelated properties with a common prefix': [
        '.one{color:red}.two{column-gap:1px}.one{column-count:2}',
        '.one{color:red;column-count:2}.two{column-gap:1px}'
      ],
      'variables with a common prefix': [
        '.one{color:red}.two{--size:1px}.one{--size-big:2px}',
        '.one{color:red;--size-big:2px}.two{--size:1px}'
      ]
      // 'up - blocked': [
      //   '.one{color:red;with:100%}.two{display:inline-block;width:10px}.one{font-weight:400;display:block}',
      //   '.one{color:red;with:100%}.two{display:inline-block;width:10px}.one{font-weight:400;display:block}'
      // ]
    }, { level: 2 })
  )
  .addBatch(
    optimizerContext('with level 2 off but mergeNonAdjacentRules on', {
      'of element selectors': [
        '.one{color:red}.two{color:#fff}.one{font-weight:400}',
        '.one{color:red;font-weight:400}.two{color:#fff}.one{}'
      ]
    }, { level: { 2: { all: false, mergeNonAdjacentRules: true } } })
  )
  .addBatch(
    optimizerContext('with level 2 off but mergeNonAdjacentRules set to body', {
      'of element selectors': [
        '.one{color:red}.two{color:#fff}.one{font-weight:400}',
        '.one{color:red}.two{color:#fff}.one{font-weight:400}'
      ]
    }, { level: { 2: { all: false, mergeNonAdjacentRules: 'body' } } })
  )
  .addBatch(
    optimizerContext('level 2 off', {
      'up': [
        '.one{color:red}.two{color:#fff}.one{font-weight:400}',
        '.one{color:red}.two{color:#fff}.one{font-weight:400}'
      ],
      'down': [
        '.one{color:red}.two{font-weight:700}.one{font-weight:400}',
        '.one{color:red}.two{font-weight:700}.one{font-weight:400}'
      ]
    }, { level: 1 })
  )
  .export(module);
