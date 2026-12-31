var vows = require('vows');

var optimizerContext = require('../../test-helper').optimizerContext;
var optimizers = require('../../../lib/optimizer/level-1/value-optimizers');

vows.describe('level 1 optimizations')
  .addBatch(
    optimizerContext('selectors', {
      'optimized': [
        'a{}',
        ''
      ],
      'whitespace': [
        ' div  > span{color:red}',
        'div>span{color:red}'
      ],
      'line breaks': [
        ' div  >\n\r\n span{color:red}',
        'div>span{color:red}'
      ],
      'more line breaks': [
        '\r\ndiv\n{color:red}',
        'div{color:red}'
      ],
      '+html': [
        '*+html .foo{color:red}',
        ''
      ],
      'adjacent nav': [
        'div + nav{color:red}',
        'div+nav{color:red}'
      ],
      'heading & trailing': [
        ' a {color:red}',
        'a{color:red}'
      ],
      'descendant selector': [
        'div > a{color:red}',
        'div>a{color:red}'
      ],
      'next selector': [
        'div + a{color:red}',
        'div+a{color:red}'
      ],
      'sibling selector': [
        'div  ~ a{color:red}',
        'div~a{color:red}'
      ],
      'pseudo classes': [
        'div  :first-child{color:red}',
        'div :first-child{color:red}'
      ],
      'pseudo classes - nth-child(1) to first-child': [
        '.block:nth-child(1){color:red}',
        '.block:first-child{color:red}'
      ],
      'pseudo classes - nth-of-type(1) to first-of-type': [
        '.block:nth-of-type(1){color:red}',
        '.block:first-of-type{color:red}'
      ],
      'pseudo classes - nth-of-type(even) to nth-of-type(2n)': [
        '.block:nth-of-type(even){color:red}',
        '.block:nth-of-type(2n){color:red}'
      ],
      'pseudo classes - nth-child(even) to nth-child(2n)': [
        '.block:nth-child(even){color:red}',
        '.block:nth-child(2n){color:red}'
      ],
      'pseudo classes - nth-of-type(2n+1) to nth-of-type(odd)': [
        '.block:nth-of-type(2n+1){color:red}',
        '.block:nth-of-type(odd){color:red}'
      ],
      'pseudo classes - nth-child(2n+1) to nth-child(odd)': [
        '.block:nth-child(2n+1){color:red}',
        '.block:nth-child(odd){color:red}'
      ],
      'pseudo classes - nth-last-child(1) to last-child': [
        '.block:nth-last-child(1){color:red}',
        '.block:last-child{color:red}'
      ],
      'pseudo classes - nth-last-of-type(1) to last-of-type': [
        '.block:nth-last-of-type(1){color:red}',
        '.block:last-of-type{color:red}'
      ],
      'pseudo classes - nth-last-of-type(even) to nth-last-of-type(2n)': [
        '.block:nth-last-of-type(even){color:red}',
        '.block:nth-last-of-type(2n){color:red}'
      ],
      'pseudo classes - nth-last-child(even) to nth-last-child(2n)': [
        '.block:nth-last-child(even){color:red}',
        '.block:nth-last-child(2n){color:red}'
      ],
      'pseudo classes - nth-last-of-type(2n+1) to nth-last-of-type(odd)': [
        '.block:nth-last-of-type(2n+1){color:red}',
        '.block:nth-last-of-type(odd){color:red}'
      ],
      'pseudo classes - nth-last-child(2n+1) to nth-last-child(odd)': [
        '.block:nth-last-child(2n+1){color:red}',
        '.block:nth-last-child(odd){color:red}'
      ],
      'tabs': [
        'div\t\t{color:red}',
        'div{color:red}'
      ],
      'universal selector - id, class, and property': [
        '* > *#id > *.class > *[property]{color:red}',
        '*>#id>.class>[property]{color:red}'
      ],
      'universal selector - pseudo': [
        '*:first-child{color:red}',
        ':first-child{color:red}'
      ],
      'universal selector - standalone': [
        'label ~ * + span{color:red}',
        'label~*+span{color:red}'
      ],
      'order': [
        'b,div,a{color:red}',
        'a,b,div{color:red}'
      ],
      'duplicates': [
        'a,div,.class,.class,a ,div > a{color:red}',
        '.class,a,div,div>a{color:red}',
      ],
      'mixed': [
        ' label   ~  \n*  +  span , div>*.class, section\n\n{color:red}',
        'div>.class,label~*+span,section{color:red}'
      ],
      'nth arguments': [
        '.block:nth-child(n + 2){color:red}',
        '.block:nth-child(n+2){color:red}'
      ],
      'nth-child with selector': [
        '.block:nth-child(-n + 3 of .noted){background:red}',
        '.block:nth-child(-n + 3 of .noted){background:red}'
      ],
      'nth-child with even and odd selectors': [
        '.li:nth-child(even of .noted){background:green}.li:nth-child(odd of .noted){background:red}',
        '.li:nth-child(even of .noted){background:green}.li:nth-child(odd of .noted){background:red}'
      ],
      'nth-last-child with selector': [
        'table > thead > tr > th:nth-last-child(1 of .field){border-right-width:var(--width)}',
        'table>thead>tr>th:nth-last-child(1 of .field){border-right-width:var(--width)}'
      ],
      'nth-child with type selector': [
        ':nth-child(1 of button){color:red}',
        ':nth-child(1 of button){color:red}'
      ],
      'nth-last-child with selector list': [
        '.group > span:nth-last-child(2 of .pick, .group .marked){color:red}',
        '.group>span:nth-last-child(2 of .pick,.group .marked){color:red}'
      ],
      'multiple filtered nth pseudo classes': [
        'li:nth-child(2 of .pick):nth-last-child(1 of .pick){color:red}',
        'li:nth-child(2 of .pick):nth-last-child(1 of .pick){color:red}'
      ],
      'nth-child with selector and uppercase pseudo class': [
        'li:NTH-CHILD(odd of .pick){color:red}',
        'li:NTH-CHILD(odd of .pick){color:red}'
      ],
      'nth-child with selector and nested pseudo class': [
        'div:nth-child(1 of .fnord){color:black}div:not(:nth-child(1 of .fnord)){color:red}',
        'div:nth-child(1 of .fnord){color:#000}div:not(:nth-child(1 of .fnord)){color:red}'
      ],
      'nth-last-child arguments without selector': [
        '.block:nth-last-child(n + 2){color:red}',
        '.block:nth-last-child(n+2){color:red}'
      ],
      'escaped joining character #1': [
        '.class\\~ div{color:red}',
        '.class\\~ div{color:red}'
      ],
      'escaped joining character #2': [
        '.class\\+\\+ div{color:red}',
        '.class\\+\\+ div{color:red}'
      ],
      'escaped joining character #3': [
        '.class\\>  \\~div{color:red}',
        '.class\\> \\~div{color:red}'
      ],
      'escaped characters': [
        '.a\\+\\+b{color:red}',
        '.a\\+\\+b{color:red}'
      ],
      'quotes #1': [
        '.a[title="a b c\'s d e f"]{color:red}',
        '.a[title="a b c\'s d e f"]{color:red}'
      ],
      'quotes #2': [
        '.b[data-json=\'"aaaa":"bbbb"\']{color:red}',
        '.b[data-json=\'"aaaa":"bbbb"\']{color:red}'
      ],
      'single word case insensitive attribute with quotes': [
        '.block[data-value="test" i]{color:red}',
        '.block[data-value=test i]{color:red}'
      ],
      'multiword case insensitive attribute with quotes': [
        '.block[data-value="test me" i]{color:red}',
        '.block[data-value="test me"i]{color:red}'
      ],
      'single word case insensitive attribute without quotes': [
        '.block[data-value=test i]{color:red}',
        '.block[data-value=test i]{color:red}'
      ],
      'no rule scope': [
        '{overflow:hidden}',
        ''
      ],
      'invalid characters #1': [
        '<![CDATA[p.b{background:red}]]>',
        ''
      ],
      'invalid characters #2': [
        '<funky{background:red}',
        ''
      ],
      'invalid characters #3 - relation at the beginning': [
        '>.funky{background:red}',
        ''
      ],
      'invalid characters #4 - semicolon': [
        'body;{body}',
        ''
      ],
      'html comments': [
        '<!-- a{color:red} --> p{color:red} <!--div{color:red}--> ',
        'a{color:red}p{color:red}div{color:red}'
      ],
      'missing semicolon and brace in the middle': [
        'body{color:red a{color:blue;}',
        ''
      ],
      'null as a selector name': [
        '.null{color:red}',
        '.null{color:red}'
      ],
      'null inside selector name': [
        '.block--null{color:red}',
        '.block--null{color:red}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('selectors - sorting when tidySelectors is off', {
      'no numbers': [
        '.block,.another-block,.one-more-block{color:red}',
        '.another-block,.block,.one-more-block{color:red}'
      ]
    }, { level: { 1: { tidySelectors: false } } })
  )
  .addBatch(
    optimizerContext('selectors - natural order', {
      'no numbers': [
        '.block,.another-block,.one-more-block{color:red}',
        '.another-block,.block,.one-more-block{color:red}'
      ],
      'some numbers': [
        '.block-3,.block-11,.block{color:red}',
        '.block,.block-3,.block-11{color:red}'
      ],
      'all numbers': [
        '.block-3,.block-11,.block-1{color:red}',
        '.block-1,.block-3,.block-11{color:red}'
      ],
      'complex numbers': [
        '.block-1__element-11,.block-1__element-2,.block-12__element-1,.block-3__element-1{color:red}',
        '.block-1__element-2,.block-1__element-11,.block-3__element-1,.block-12__element-1{color:red}'
      ],
    }, { level: { 1: { selectorsSortingMethod: 'natural' } } })
  )
  .addBatch(
    optimizerContext('selectors - no sorting', {
      'no numbers': [
        '.block,.another-block,.one-more-block{color:red}',
        '.block,.another-block,.one-more-block{color:red}'
      ],
      'complex numbers': [
        '.block-1__element-11,.block-1__element-2,.block-12__element-1,.block-3__element-1{color:red}',
        '.block-1__element-11,.block-1__element-2,.block-12__element-1,.block-3__element-1{color:red}'
      ],
    }, { level: { 1: { selectorsSortingMethod: 'none' } } })
  )
  .addBatch(
    optimizerContext('selectors - no sorting aliased as `false`', {
      'no numbers': [
        '.block,.another-block,.one-more-block{color:red}',
        '.block,.another-block,.one-more-block{color:red}'
      ],
      'complex numbers': [
        '.block-1__element-11,.block-1__element-2,.block-12__element-1,.block-3__element-1{color:red}',
        '.block-1__element-11,.block-1__element-2,.block-12__element-1,.block-3__element-1{color:red}'
      ],
    }, { level: { 1: { selectorsSortingMethod: false } } })
  )
  .addBatch(
    optimizerContext('selectors - ie8', {
      '+html': [
        '*+html .foo{color:red}',
        ''
      ],
      '+first-child html': [
        '*:first-child+html .foo{color:red}',
        ''
      ],
      '+html - complex': [
        '*+html .foo,.bar{color:red}',
        '.bar{color:red}'
      ]
    }, { level: 1, compatibility: 'ie8' })
  )
  .addBatch(
    optimizerContext('selectors - ie7', {
      '+html': [
        '*+html .foo{color:red}',
        '*+html .foo{color:red}'
      ],
      '+html - complex': [
        '*+html .foo,.bar{color:red}',
        '*+html .foo,.bar{color:red}'
      ]
    }, { level: 1, compatibility: 'ie7' })
  )
  .addBatch(
    optimizerContext('selectors - adjacent space', {
      'with whitespace': [
        'div + nav{color:red}',
        'div+ nav{color:red}'
      ],
      'without whitespace': [
        'div+nav{color:red}',
        'div+ nav{color:red}'
      ]
    }, { level: 1, compatibility: { selectors: { adjacentSpace: true } } })
  )
  .addBatch(
    optimizerContext('selectors - rule list in a pseudo class', {
      'space is not removed': [
        ':host-context(main article){color:red}',
        ':host-context(main article){color:red}'
      ],
      'extra spaces are removed': [
        ':host-context(main   article){color:red}',
        ':host-context(main article){color:red}'
      ],
      'extra spaces with comma are removed': [
        ':host-context(main,   article){color:red}',
        ':host-context(main,article){color:red}'
      ],
      'space is not removed in multiple rules': [
        ':host-context(main footer),:host-context(main header){color:red}',
        ':host-context(main footer),:host-context(main header){color:red}'
      ],
      'space is not removed from :not pseudo-class': [
        ':not(.block1 .block1__block2){color:red}',
        ':not(.block1 .block1__block2){color:red}'
      ],
      'space in scoped pseudo class': [
        '.container:not(#BorlabsCookieBox .container){max-width:1280px!important}',
        '.container:not(#BorlabsCookieBox .container){max-width:1280px!important}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('selectors - disabled empty removal', {
      'no body': [
        'a{}',
        'a{}'
      ],
      'body with whitespace': [
        'a{\n}',
        'a{}'
      ],
      'body with comment': [
        'a{/* a comment */}',
        'a{}'
      ],
      'body with comment and ignored value': [
        '.block{/* a comment */_color: red}',
        '.block{}'
      ],
      'top level comment': [
        '/* comment */.block{}',
        '.block{}'
      ],
      '@media query': [
        '@media screen{}',
        '@media screen{}'
      ]
    }, { level: { 1: { removeEmpty: false } } })
  )
  .addBatch(
    optimizerContext('background', {
      'none to 0 0': [
        'a{background:none}',
        'a{background:0 0}'
      ],
      'transparent to 0 0': [
        'a{background:transparent}',
        'a{background:0 0}'
      ],
      'any other': [
        'a{background:red}',
        'a{background:red}'
      ],
      'none to other': [
        'a{background:transparent no-repeat}',
        'a{background:transparent no-repeat}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('border-*-radius', {
      'spaces around /': [
        'a{border-radius:2em  /  1em}',
        'a{border-radius:2em/1em}'
      ],
      'symmetric expanded to shorthand': [
        'a{border-radius:1em 2em 3em 4em / 1em 2em 3em 4em}',
        'a{border-radius:1em 2em 3em 4em}'
      ],
      'asymmetric kept as is': [
        'a{border-top-left-radius:1em 2em}',
        'a{border-top-left-radius:1em 2em}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('box-shadow', {
      'four zeros': [
        'a{box-shadow:0 0 0 0}',
        'a{box-shadow:0 0}'
      ],
      'four zeros in vendor prefixed': [
        'a{-webkit-box-shadow:0 0 0 0}',
        'a{-webkit-box-shadow:0 0}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('colors', {
      'rgb to hex': [
        'a{color:rgb(255,254,253)}',
        'a{color:#fffefd}'
      ],
      'rgba not to hex': [
        'a{color:rgba(255,254,253,.5)}',
        'a{color:rgba(255,254,253,.5)}'
      ],
      'rgba of numbers': [
        'a{color:rgba(255,255,255,50%)}',
        'a{color:rgba(255,255,255,50%)}'
      ],
      'rgba of percentages': [
        'a{color:rgba(100%,100%,100%,50%)}',
        'a{color:rgba(100%,100%,100%,50%)}'
      ],
      'hsl to hex': [
        'a{color:hsl(240,100%,50%)}',
        'a{color:#00f}'
      ],
      'hsla not to hex': [
        'a{color:hsla(240,100%,50%,.5)}',
        'a{color:hsla(240,100%,50%,.5)}'
      ],
      'long hex to short hex': [
        'a{color:#ff00ff}',
        'a{color:#f0f}'
      ],
      'hex to name': [
        'a{color:#f00}',
        'a{color:red}'
      ],
      'name to hex': [
        'a{color:white}',
        'a{color:#fff}'
      ],
      'transparent black rgba to transparent': [
        'a{color:rgba(0,0,0,0)}',
        'a{color:transparent}'
      ],
      'transparent non-black rgba': [
        'a{color:rgba(255,0,0,0)}',
        'a{color:rgba(255,0,0,0)}'
      ],
      'transparent black hsla to transparent': [
        'a{color:hsla(0,0%,0%,0)}',
        'a{color:transparent}'
      ],
      'transparent non-black hsla': [
        'a{color:rgba(240,0,0,0)}',
        'a{color:rgba(240,0,0,0)}'
      ],
      'space-separated rgb': [
        'a{color:rgba(240 0 0)}',
        'a{color:rgba(240 0 0)}'
      ],
      'space-separated rgba': [
        'a{color:rgba(240 0 0 / .1)}',
        'a{color:rgba(240 0 0 / .1)}'
      ],
      'space-separated hsl': [
        'a{color:hsla(240 0% 0%)}',
        'a{color:hsla(240 0% 0%)}'
      ],
      'space-separated hsla': [
        'a{color:hsla(240 0% 0% / 10%)}',
        'a{color:hsla(240 0% 0% / 10%)}'
      ],
      'space-separated hsl with deg': [
        'a{color:hsla(240deg 0% 0%)}',
        'a{color:hsla(240deg 0% 0%)}'
      ],
      'space-separated hsla with deg': [
        'a{color:hsla(240deg 0% 0% / .1)}',
        'a{color:hsla(240deg 0% 0% / .1)}'
      ],
      'partial hex to name': [
        'a{color:#f00000}',
        'a{color:#f00000}'
      ],
      'partial hex further down to name': [
        'a{background:url(test.png) #f00000}',
        'a{background:url(test.png) #f00000}'
      ],
      'partial name to hex': [
        'a{color:greyish}',
        'a{color:greyish}'
      ],
      'partial name further down to hex': [
        'a{background:url(test.png) blueish}',
        'a{background:url(test.png) blueish}'
      ],
      'partial name as a suffix': [
        'a{font-family:alrightsanslp-black}',
        'a{font-family:alrightsanslp-black}'
      ],
      'invalid rgba declaration - color': [
        'a{color:rgba(255 0 0)}',
        'a{color:rgba(255 0 0)}'
      ],
      'invalid rgba declaration - background': [
        'a{background:rgba(255 0 0)}',
        'a{background:rgba(255 0 0)}'
      ],
      'uppercase hex to lowercase hex': [
        'a{color:#FFF}',
        'a{color:#fff}'
      ],
      'uppercase long hex to lowercase hex inside gradient 1234': [
        '.block{background-image:linear-gradient(to top,#AABBCC,#FFFFFF)}',
        '.block{background-image:linear-gradient(to top,#abc,#fff)}'
      ],
      '4-value hex': [
        '.block{color:#0f0a}',
        '.block{color:#0f0a}'
      ],
      '8-value hex': [
        '.block{color:#00ff0080}',
        '.block{color:#00ff0080}'
      ],
      'hsla with variables': [
        '.block{color: hsl(0, 0%, calc((var(--button_color_l) - 65) * -100%))}',
        '.block{color:hsl(0,0%,calc((var(--button_color_l) - 65) * -100%))}'
      ],
      'rgba inside a function #1': [
        '.block{background-image:linear-gradient(to right,rgba(255,255,255,0),rgba(255,255,255,1))}',
        '.block{background-image:linear-gradient(to right,rgba(255,255,255,0),#fff)}'
      ],
      'rgba inside a function #2': [
        '.block{background:linear-gradient(hsla(0,0%,98%,.8),hsla(0,0%,98%,.8)) 0 0/100% 1px no-repeat #f0de98}',
        '.block{background:linear-gradient(hsla(0,0%,98%,.8),hsla(0,0%,98%,.8)) 0 0/100% 1px no-repeat #f0de98}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('colors - ie8 compatibility', {
      'transparent black rgba': [
        'a{color:rgba(0,0,0,0)}',
        'a{color:rgba(0,0,0,0)}'
      ],
      'transparent non-black rgba': [
        'a{color:rgba(255,0,0,0)}',
        'a{color:rgba(255,0,0,0)}'
      ],
      'transparent black hsla': [
        'a{color:hsla(0,0%,0%,0)}',
        'a{color:hsla(0,0%,0%,0)}'
      ],
      'transparent non-black hsla': [
        'a{color:rgba(240,0,0,0)}',
        'a{color:rgba(240,0,0,0)}'
      ]
    }, { level: 1, compatibility: 'ie8' })
  )
  .addBatch(
    optimizerContext('colors - ie7 compatibility', {
      '8-value hex in gradient': [
        '.block{filter:progid:DXImageTransform.Microsoft.gradient(gradientType=0, startColorstr= #66000000, endColorstr= #66000000)}',
        '.block{filter:progid:DXImageTransform.Microsoft.gradient(gradientType=0, startColorstr=#66000000, endColorstr=#66000000)}'
      ]
    }, { level: 1, compatibility: 'ie7' })
  )
  .addBatch(
    optimizerContext('colors - no optimizations', {
      'long hex into short': [
        'a{color:#ff00ff}',
        'a{color:#ff00ff}'
      ],
      'short hex into name': [
        'a{color:#f00}',
        'a{color:#f00}'
      ],
      'name into hex': [
        'a{color:white}',
        'a{color:white}'
      ],
      'hsl zeros': [
        'a{color:hsl(0,0%,100%)}',
        'a{color:hsl(0,0%,100%)}'
      ]
    }, { level: 1, compatibility: { properties: { colors: false } } })
  )
  .addBatch(
    optimizerContext('filter', {
      'legacy standard': [
        'a{filter:progid:DXImageTransform.Microsoft.gradient(startColorstr=\'#cccccc\',endColorstr=\'#000000\', enabled=true)}',
        ''
      ],
      'legacy alpha shorthand': [
        'a{filter:alpha(Opacity=80)}',
        ''
      ],
      'legacy chroma shorthand': [
        'a{filter:chroma(color=#919191)}',
        ''
      ],
      'legacy -ms-filter': [
        'a{-ms-filter:progid:DXImageTransform.Microsoft.gradient(startColorstr=\'#cccccc\',endColorstr=\'#000000\', enabled=true);-ms-filter:chroma(color=#000000)}',
        ''
      ],
      'new filters': [
        '.block{filter:sepia(60%)}',
        '.block{filter:sepia(60%)}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('filter when preserved', {
      'spaces after comma': [
        'a{filter:progid:DXImageTransform.Microsoft.gradient(startColorstr=\'#cccccc\',endColorstr=\'#000000\', enabled=true)}',
        'a{filter:progid:DXImageTransform.Microsoft.gradient(startColorstr=\'#cccccc\', endColorstr=\'#000000\', enabled=true)}'
      ],
      'single Alpha filter': [
        'a{filter:progid:DXImageTransform.Microsoft.Alpha(Opacity=80)}',
        'a{filter:alpha(Opacity=80)}'
      ],
      'single Chroma filter': [
        'a{filter:progid:DXImageTransform.Microsoft.Chroma(color=#919191)}',
        'a{filter:chroma(color=#919191)}'
      ],
      'multiple filters': [
        'a{filter:progid:DXImageTransform.Microsoft.Alpha(Opacity=80) progid:DXImageTransform.Microsoft.Chroma(color=#919191)}',
        'a{filter:progid:DXImageTransform.Microsoft.Alpha(Opacity=80) progid:DXImageTransform.Microsoft.Chroma(color=#919191)}'
      ]
    }, { compatibility: 'ie9', level: 1 })
  )
  .addBatch(
    optimizerContext('font', {
      'in shorthand': [
        'a{font:normal 13px/20px sans-serif}',
        'a{font:normal 13px/20px sans-serif}'
      ],
      'in shorthand with fractions': [
        'a{font:bold .9em sans-serif}',
        'a{font:bold .9em sans-serif}'
      ],
      'with font wariant and style': [
        'a{font:normal normal normal 13px/20px sans-serif}',
        'a{font:normal normal normal 13px/20px sans-serif}'
      ],
      'with mixed order of variant and style': [
        'a{font:normal 300 normal 13px/20px sans-serif}',
        'a{font:normal 300 normal 13px/20px sans-serif}'
      ],
      'with mixed normal and weight': [
        'a{font:normal small-caps 400 medium Georgia,sans-serif}',
        'a{font:normal small-caps 400 medium Georgia,sans-serif}'
      ],
      'with line height': [
        'a{font:11px/normal sans-serif}',
        'a{font:11px/normal sans-serif}'
      ],
      'with mixed bold weight and variant #1': [
        'a{font:normal bold 17px sans-serif}',
        'a{font:normal bold 17px sans-serif}'
      ],
      'with mixed bold weight and variant #2': [
        'a{font:bold normal 17px sans-serif}',
        'a{font:bold normal 17px sans-serif}'
      ],
      'with color in local font name': [
        '@font-face{src:local("Sans Black Italic")}',
        '@font-face{src:local("Sans Black Italic")}',
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('font-weight', {
      'normal to 400': [
        'a{font-weight:normal}',
        'a{font-weight:400}'
      ],
      'bold to 700': [
        'a{font-weight:bold}',
        'a{font-weight:700}'
      ],
      'any other': [
        'a{font-weight:bolder}',
        'a{font-weight:bolder}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('font-weight - when disabled', {
      'normal to 400': [
        'a{font-weight:normal}',
        'a{font-weight:normal}'
      ],
      'bold to 700': [
        'a{font-weight:bold}',
        'a{font-weight:bold}'
      ],
      'any other': [
        'a{font-weight:bolder}',
        'a{font-weight:bolder}'
      ],
      'in shorthand': [
        'a{font:normal 13px/20px sans-serif}',
        'a{font:normal 13px/20px sans-serif}'
      ],
      'in shorthand with fractions': [
        'a{font:bold .9em sans-serif}',
        'a{font:bold .9em sans-serif}'
      ]
    }, { level: { 1: { optimizeFontWeight: false } } })
  )
  .addBatch(
    optimizerContext('ie hacks', {
      'underscore': [
        'a{_width:101px}',
        ''
      ],
      'asterisk': [
        'a{*width:101px}',
        ''
      ],
      '\\0 backslash': [
        'a{width:101px\\0}',
        ''
      ],
      '\\9 backslash': [
        'a{width:101px\\9}',
        ''
      ],
      'bang': [
        'a{color:red !ie}',
        ''
      ],
      'before content': [
        'a{*width:101px;color:red!important}',
        'a{color:red!important}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('ie hacks in IE11 mode', {
      'underscore': [
        'a{_width:101px}',
        ''
      ],
      'asterisk': [
        'a{*width:101px}',
        ''
      ],
      '\\0 backslash': [
        'a{width:101px\\0}',
        'a{width:101px\\0}'
      ],
      '\\9 backslash': [
        'a{width:101px\\9}',
        'a{width:101px\\9}'
      ],
      'bang': [
        'a{color:red !ie}',
        ''
      ]
    }, { level: 1, compatibility: 'ie11' })
  )
  .addBatch(
    optimizerContext('ie hacks in IE10 mode', {
      'underscore': [
        'a{_width:101px}',
        ''
      ],
      'asterisk': [
        'a{*width:101px}',
        ''
      ],
      '\\0 backslash': [
        'a{width:101px\\0}',
        'a{width:101px\\0}'
      ],
      '\\9 backslash': [
        'a{width:101px\\9}',
        'a{width:101px\\9}'
      ],
      'bang': [
        'a{color:red !ie}',
        ''
      ]
    }, { level: 1, compatibility: 'ie10' })
  )
  .addBatch(
    optimizerContext('ie hacks in IE9 mode', {
      'underscore': [
        'a{_width:101px}',
        ''
      ],
      'asterisk': [
        'a{*width:101px}',
        ''
      ],
      '\\0 backslash': [
        'a{width:101px\\0}',
        'a{width:101px\\0}'
      ],
      '\\9 backslash': [
        'a{width:101px\\9}',
        'a{width:101px\\9}'
      ],
      'bang': [
        'a{color:red !ie}',
        ''
      ]
    }, { level: 1, compatibility: 'ie9' })
  )
  .addBatch(
    optimizerContext('ie hacks in IE8 mode', {
      'underscore': [
        'a{_width:101px}',
        'a{_width:101px}'
      ],
      'asterisk': [
        'a{*width:101px}',
        'a{*width:101px}'
      ],
      '\\0 backslash': [
        'a{width:101px\\0}',
        'a{width:101px\\0}'
      ],
      '\\9 backslash': [
        'a{width:101px\\9}',
        'a{width:101px\\9}'
      ],
      'bang': [
        'a{color:red !ie}',
        ''
      ]
    }, { level: 1, compatibility: 'ie8' })
  )
  .addBatch(
    optimizerContext('ie hacks in IE7 mode', {
      'underscore': [
        'a{_width:101px}',
        'a{_width:101px}'
      ],
      'asterisk': [
        'a{*width:101px}',
        'a{*width:101px}'
      ],
      '\\0 backslash': [
        'a{width:101px\\0}',
        'a{width:101px\\0}'
      ],
      '\\9 backslash': [
        'a{width:101px\\9}',
        'a{width:101px\\9}'
      ],
      'bang': [
        'a{color:red !ie}',
        'a{color:red !ie}'
      ]
    }, { level: 1, compatibility: 'ie7' })
  )
  .addBatch(
    optimizerContext('important', {
      'minified': [
        'a{color:red!important}',
        'a{color:red!important}'
      ],
      'space before !': [
        'a{color:red !important}',
        'a{color:red!important}',
      ],
      'space after !': [
        'a{color:red! important}',
        'a{color:red!important}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('outline', {
      'none to 0': [
        'a{outline:none}',
        'a{outline:0}'
      ],
      'any other': [
        'a{outline:10px}',
        'a{outline:10px}'
      ],
      'none and any other': [
        'a{outline:none solid 1px}',
        'a{outline:none solid 1px}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('rounding', {
      'pixels': [
        'a{transform:translateY(123.31135px)}',
        'a{transform:translateY(123.311px)}'
      ],
      'percents': [
        'a{left:20.1231%}',
        'a{left:20.123%}'
      ],
      'ems': [
        'a{left:1.1231em}',
        'a{left:1.123em}'
      ],
      'inside strings': [
        '.block{background-image:image-set(url("//s1.server.com/img.png") 1x)}',
        '.block{background-image:image-set(url("//s1.server.com/img.png") 1x)}'
      ]
    }, { level: { 1: { roundingPrecision: 3 } } })
  )
  .addBatch(
    optimizerContext('rounding disabled', {
      'pixels': [
        'a{transform:translateY(123.31135px)}',
        'a{transform:translateY(123.31135px)}'
      ],
      'percents': [
        'a{left:20.1231%}',
        'a{left:20.1231%}'
      ],
      'ems': [
        'a{left:1.1231em}',
        'a{left:1.1231em}'
      ],
      'inside strings': [
        '.block{background-image:image-set(url("//s1.server.com/img.png") 1x)}',
        '.block{background-image:image-set(url("//s1.server.com/img.png") 1x)}'
      ]
    }, { level: { 1: { roundingPrecision: 'off' } } })
  )
  .addBatch(
    optimizerContext('rounding disabled when option value not castable to int', {
      'pixels': [
        'a{transform:translateY(123.31135px)}',
        'a{transform:translateY(123.31135px)}'
      ],
      'percents': [
        'a{left:20.1231%}',
        'a{left:20.1231%}'
      ],
      'ems': [
        'a{left:1.1231em}',
        'a{left:1.1231em}'
      ]
    }, { level: { 1: { roundingPrecision: '\'-1\'' } } })
  )
  .addBatch(
    optimizerContext('fine-grained rounding', {
      'pixels': [
        'a{transform:translateY(123.31135px)}',
        'a{transform:translateY(123px)}'
      ],
      'percents': [
        'a{left:20.1231%}',
        'a{left:20.1%}'
      ],
      'ems': [
        'a{left:1.1231em}',
        'a{left:1.12em}'
      ]
    }, { level: { 1: { roundingPrecision: '*=2,%=1,px=0' } } })
  )
  .addBatch(
    optimizerContext('units', {
      'pixels': [
        'a{width:0px}',
        'a{width:0}'
      ],
      'degrees': [
        'div{background:linear-gradient(0deg,red,#fff)}',
        'div{background:linear-gradient(0deg,red,#fff)}'
      ],
      'degrees when not mixed': [
        'div{transform:rotate(0deg) skew(0deg)}',
        'div{transform:rotate(0) skew(0)}'
      ],
      'non-zero degrees when not mixed': [
        'div{transform:rotate(10deg) skew(.5deg)}',
        'div{transform:rotate(10deg) skew(.5deg)}'
      ],
      'ch': [
        'div{width:0ch;height:0ch}',
        'div{width:0;height:0}'
      ],
      'rem': [
        'div{width:0rem;height:0rem}',
        'div{width:0;height:0}'
      ],
      'vh': [
        'div{width:0vh;height:0vh}',
        'div{width:0;height:0}'
      ],
      'vm': [
        'div{width:0vm;height:0vm}',
        'div{width:0;height:0}'
      ],
      'vmax': [
        'div{width:0vmax;height:0vmax}',
        'div{width:0;height:0}'
      ],
      'vmin': [
        'div{width:0vmin;height:0vmin}',
        'div{width:0;height:0}'
      ],
      'vw': [
        'div{width:0vw;height:0vw}',
        'div{width:0;height:0}'
      ],
      'mixed units': [
        'a{margin:0em 0rem 0px 0pt}',
        'a{margin:0}'
      ],
      'mixed values #1': [
        'a{padding:10px 0em 30% 0rem}',
        'a{padding:10px 0 30% 0}'
      ],
      'mixed values #2': [
        'a{padding:10ch 0vm 30vmin 0vw}',
        'a{padding:10ch 0 30vmin 0}'
      ],
      'inside calc': [
        'a{font-size:calc(100% + 0px)}',
        'a{font-size:calc(100% + 0px)}'
      ],
      'flex': [
        'a{flex:1 0 0%}',
        'a{flex:1 0 0%}'
      ],
      'flex–basis': [
        'a{flex-basis:0%}',
        'a{flex-basis:0%}'
      ],
      'prefixed flex': [
        'a{-ms-flex:1 0 0px;-webkit-flex:1 0 0px}',
        'a{-ms-flex:1 0 0px;-webkit-flex:1 0 0px}'
      ],
      'prefixed flex–basis': [
        'a{-webkit-flex-basis:0px}',
        'a{-webkit-flex-basis:0px}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('units in compatibility mode', {
      'pixels': [
        'a{width:0px}',
        'a{width:0}'
      ],
      'mixed units': [
        'a{margin:0em 0rem 0px 0pt}',
        'a{margin:0 0rem 0 0}'
      ],
      'mixed values #1': [
        'a{padding:10px 0em 30% 0rem}',
        'a{padding:10px 0 30% 0rem}'
      ],
      'mixed values #2': [
        'a{padding:10ch 0vm 30vmin 0vw}',
        'a{padding:10ch 0vm 30vmin 0vw}'
      ]
    }, { level: 1, compatibility: 'ie8' })
  )
  .addBatch(
    optimizerContext('rpx unit when disabled in level 1', {
      'is kept': [
        '.block{border:2rpx solid #ddd}',
        '.block{border:2rpx solid #ddd}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('rpx unit when disabled in level 2', {
      'is removed': [
        '.block{border:2rpx solid #ddd}',
        '.block{border:solid #ddd}'
      ]
    }, { level: 2 })
  )
  .addBatch(
    optimizerContext('rpx unit when enabled in level 2', {
      'is removed': [
        '.block{border:2rpx solid #ddd}',
        '.block{border:2rpx solid #ddd}'
      ]
    }, { level: 2, compatibility: { customUnits: { rpx: true } } })
  )
  .addBatch(
    optimizerContext('zeros', {
      '-0 to 0': [
        'a{margin:-0}',
        'a{margin:0}'
      ],
      '-0px to 0': [
        'a{margin:-0px}',
        'a{margin:0}'
      ],
      '-0% to 0': [
        'a{min-width:-0%}',
        'a{min-width:0}'
      ],
      'missing': [
        'a{opacity:1.}',
        'a{opacity:1.}'
      ],
      'multiple': [
        'a{margin:-0 -0 -0 -0}',
        'a{margin:0}'
      ],
      'keeps negative non-zero': [
        'a{margin:-0.5em}',
        'a{margin:-.5em}'
      ],
      'inside names #1': [
        'div{animation-name:test-0-bounce}',
        'div{animation-name:test-0-bounce}'
      ],
      'inside names #2': [
        'div{animation-name:test-0bounce}',
        'div{animation-name:test-0bounce}'
      ],
      'inside names #3': [
        'div{animation-name:test-0px}',
        'div{animation-name:test-0px}'
      ],
      'strips leading from value': [
        'a{padding:010px 0015px}',
        'a{padding:10px 15px}'
      ],
      'strips leading from fractions': [
        'a{margin:-0.5em}',
        'a{margin:-.5em}'
      ],
      'strips trailing from opacity': [
        'a{opacity:1.0}',
        'a{opacity:1}'
      ],
      '.0 to 0': [
        'a{margin:.0 .0 .0 .0}',
        'a{margin:0}'
      ],
      'fraction zeros': [
        'a{margin:10.0em 15.50em 10.01em 0.0em}',
        'a{margin:10em 15.5em 10.01em 0}'
      ],
      'four zeros into one': [
        'a{margin:0 0 0 0}',
        'a{margin:0}'
      ],
      'rect zeros': [
        'a{clip:rect(0px 0px 0px 0px)}',
        'a{clip:rect(0 0 0 0)}'
      ],
      'rect zeros with non-zero value': [
        'a{clip:rect(0.5% 0px  0px 0px)}',
        'a{clip:rect(.5% 0 0 0)}'
      ],
      'rect zeros with commas': [
        'a{clip:rect(0px, 0px, 0px, 0px)}',
        'a{clip:rect(0,0,0,0)}'
      ],
      'height': [
        'a{height:0%}',
        'a{height:0%}'
      ],
      'min-height': [
        'a{min-height:0%}',
        'a{min-height:0}'
      ],
      'max-height': [
        'a{max-height:0%}',
        'a{max-height:0%}'
      ],
      'width': [
        'a{width:0%}',
        'a{width:0%}'
      ],
      'min-width': [
        'a{min-width:0%}',
        'a{min-width:0}'
      ],
      'max-width': [
        'a{max-width:0%}',
        'a{max-width:0%}'
      ],
      'preserves zero units in calc inside camel-case transform functions': [
        'a{transform:translateX(calc((100% - 1.39vw)/ 4 + 0vw)) translateY(0px)}',
        'a{transform:translateX(calc((100% - 1.39vw)/ 4 + 0vw)) translateY(0)}'
      ],
      'preserves zero units in uppercase calc': [
        'a{transform:translatex(CALC(100% - 0px))}',
        'a{transform:translatex(CALC(100% - 0px))}'
      ],
      'zero inside min function': [
        '.block{width:min(0px, 30px)}',
        '.block{width:min(0px,30px)}'
      ],
      'zero inside max function': [
        '.block{width:max(0px, 30px)}',
        '.block{width:max(0px,30px)}'
      ],
      'zero inside clamp function': [
        '.block{width:clamp(0rem, 2.5vw, 2rem)}',
        '.block{width:clamp(0rem,2.5vw,2rem)}'
      ],
      'zero inside round function': [
        '.block{width:round(up, 0px + 7px, 5px)}',
        '.block{width:round(up,0px + 7px,5px)}'
      ],
      'zero inside mod function': [
        '.block{width:mod(7px, 0px + 5px)}',
        '.block{width:mod(7px,0px + 5px)}'
      ],
      'zero inside rem function': [
        '.block{width:rem(7px, 0px + 5px)}',
        '.block{width:rem(7px,0px + 5px)}'
      ],
      'zero inside abs function': [
        '.block{width:abs(0px - 7px)}',
        '.block{width:abs(0px - 7px)}'
      ],
      'zero inside sign function': [
        '.block{opacity:sign(0px + 1px)}',
        '.block{opacity:sign(0px + 1px)}'
      ],
      'zero inside hypot function': [
        '.block{width:hypot(0px, 7px)}',
        '.block{width:hypot(0px,7px)}'
      ],
      'zero inside atan2 function': [
        '.block{transform:rotate(atan2(0px, 7px))}',
        '.block{transform:rotate(atan2(0px,7px))}'
      ],
      'zero inside calc-size function': [
        '.block{width:calc-size(auto, size + 0px)}',
        '.block{width:calc-size(auto,size + 0px)}'
      ],
      'zero next to a math function': [
        '.block{margin:round(up, 0px + 7px, 5px) 0px}',
        '.block{margin:round(up,0px + 7px,5px) 0}'
      ],
      'zero percentage inside color-mix': [
        '.block{background:color-mix(in srgb,red 0%,blue)}',
        '.block{background:color-mix(in srgb,red 0%,#00f)}'
      ],
      'zero percentage inside color-mix in a gradient': [
        '.block{background:linear-gradient(to right,color-mix(in srgb,var(--color,#0ff) 0%,transparent) 0%,color-mix(in srgb,var(--color,#0ff) 100%,transparent) 50%,color-mix(in srgb,var(--color,#0ff) 0%,transparent) 100%)}',
        '.block{background:linear-gradient(to right,color-mix(in srgb,var(--color,#0ff) 0%,transparent) 0,color-mix(in srgb,var(--color,#0ff) 100%,transparent) 50%,color-mix(in srgb,var(--color,#0ff) 0%,transparent) 100%)}'
      ],
      'fractional zero percentage inside color-mix in a gradient': [
        '.block{background:linear-gradient(color-mix(in srgb,red 0.0%,blue) 0%,blue 100%)}',
        '.block{background:linear-gradient(color-mix(in srgb,red 0%,#00f) 0,#00f 100%)}'
      ],
      'zero percentage inside color-mix in a shadow': [
        '.block{box-shadow:0px 0px 2px color-mix(in srgb,red 0%,blue)}',
        '.block{box-shadow:0 0 2px color-mix(in srgb,red 0%,#00f)}'
      ],
      'inside calc inside a gradient': [
        '.block{background:linear-gradient(red 0rem calc(50% - 0rem),#00f calc(50% + 0rem) 100%)}',
        '.block{background:linear-gradient(red 0 calc(50% - 0rem),#00f calc(50% + 0rem) 100%)}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('zeros - rounding', {
      'fractions are removed': [
        'a{margin:10.0010px}',
        'a{margin:10px}'
      ]
    }, { level: { 1: { roundingPrecision: 2 } } })
  )
  .addBatch(
    optimizerContext('zeros with disabled zeroUnits', {
      '10.0em': [
        'a{margin:10.0em}',
        'a{margin:10em}'
      ],
      '0px': [
        'a{margin:0px}',
        'a{margin:0px}'
      ],
      '0px 0px': [
        'a{margin:0px 0px}',
        'a{margin:0px 0px}'
      ],
      '0deg': [
        'div{transform:rotate(0deg) skew(0deg)}',
        'div{transform:rotate(0deg) skew(0deg)}'
      ],
      '0%': [
        'a{height:0%}',
        'a{height:0%}'
      ],
      '10%': [
        'a{width:10%}',
        'a{width:10%}'
      ]
    }, { level: 1, compatibility: { properties: { zeroUnits: false } } })
  )
  .addBatch(
    optimizerContext('comments', {
      'comment': [
        'a{/*! comment 1 */color:red/*! comment 2 */}',
        'a{/*! comment 1 */color:red/*! comment 2 */}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('whitespace', {
      'stripped spaces': [
        'div{text-shadow:rgba(255,1,1,.5) 1px}',
        'div{text-shadow:rgba(255,1,1,.5) 1px}'
      ],
      'calc': [
        'a{width:-moz-calc(100% - 1em);width:calc(100% - 1em)}',
        'a{width:-moz-calc(100% - 1em);width:calc(100% - 1em)}'
      ],
      'empty body': [
        'a{}',
        ''
      ],
      'in a body': [
        'a{   \n }',
        ''
      ],
      'after calc()': [
        'div{margin:calc(100% - 21px) 1px}',
        'div{margin:calc(100% - 21px) 1px}'
      ],
      '*nix line break inside property': [
        'a{border:2px\nsolid}',
        'a{border:2px solid}'
      ],
      'windows line break inside property': [
        'a{border:2px\r\nsolid}',
        'a{border:2px solid}'
      ],
      'tab inside property': [
        'a{border:2px\tsolid}',
        'a{border:2px solid}'
      ],
      'line breaks and special comments inside a rule': [
        'a{\ncolor:red;\n/*!*/\n\n\n\n\n\n\n/*!*/\n}',
        'a{color:red/*!*//*!*/}'
      ],
      'inside URL': [
        'a{background:url(    "about:blank"  )}',
        'a{background:url("about:blank")}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('time units', {
      'positive miliseconds to seconds': [
        'div{transition-duration:500ms}',
        'div{transition-duration:.5s}'
      ],
      'negative miliseconds to seconds': [
        'div{transition-duration:-500ms}',
        'div{transition-duration:-.5s}'
      ],
      'miliseconds to seconds when results in a too long value': [
        'div{transition-duration:1515ms}',
        'div{transition-duration:1515ms}'
      ],
      'fractional miliseconds to seconds': [
        'div{transition-duration:10000.5ms}',
        'div{transition-duration:10.0005s}'
      ],
      'negative fractional miliseconds to seconds': [
        'div{transition-duration:-10000.5ms}',
        'div{transition-duration:-10.0005s}'
      ],
      'fractional miliseconds to seconds when results in a too long value': [
        'div{transition-duration:.01ms}',
        'div{transition-duration:.01ms}'
      ],
      'negative fractional miliseconds to seconds when results in a too long value': [
        'div{transition-duration:-.01ms}',
        'div{transition-duration:-.01ms}'
      ],
      'zero miliseconds to seconds': [
        'div{transition-duration:0ms}',
        'div{transition-duration:0s}'
      ],
      'positive seconds to miliseconds': [
        'div{transition-duration:0.005s}',
        'div{transition-duration:5ms}'
      ],
      'negative seconds to miliseconds': [
        'div{transition-duration:-0.005s}',
        'div{transition-duration:-5ms}'
      ],
      'seconds to miliseconds when results in a too long value': [
        'div{transition-duration:1.2s}',
        'div{transition-duration:1.2s}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('length units', {
      'px to in': [
        'div{left:480px}',
        'div{left:480px}'
      ],
      'px to pc': [
        'div{left:32px}',
        'div{left:32px}'
      ],
      'px to pt': [
        'div{left:120px}',
        'div{left:120px}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('length units in compatibility mode', {
      'px to in': [
        'div{left:480px}',
        'div{left:480px}'
      ],
      'px to pc': [
        'div{left:32px}',
        'div{left:32px}'
      ],
      'px to pt': [
        'div{left:120px}',
        'div{left:120px}'
      ]
    }, { level: 1, compatibility: 'ie8' })
  )
  .addBatch(
    optimizerContext('length units when turned on', {
      'positive px to in': [
        'div{left:480px}',
        'div{left:5in}'
      ],
      'negative px to in': [
        'div{left:-96px}',
        'div{left:-1in}'
      ],
      'positive px to pc': [
        'div{left:32px}',
        'div{left:2pc}'
      ],
      'negative px to pc': [
        'div{left:-160px}',
        'div{left:-10pc}'
      ],
      'positive px to pt': [
        'div{left:120px}',
        'div{left:90pt}'
      ],
      'negative px to pt': [
        'div{left:-120px}',
        'div{left:-90pt}'
      ],
      'in calc': [
        'div{left:calc(100% - 480px)}',
        'div{left:calc(100% - 5in)}'
      ],
      'in transform': [
        'div{transform:translateY(32px)}',
        'div{transform:translateY(2pc)}'
      ]
    }, { level: 1, compatibility: { properties: { shorterLengthUnits: true } } })
  )
  .addBatch(
    optimizerContext('length units when turned on selectively', {
      'px to in': [
        'div{left:480px}',
        'div{left:30pc}'
      ],
      'px to pc': [
        'div{left:32px}',
        'div{left:2pc}'
      ],
      'px to pt': [
        'div{left:120px}',
        'div{left:120px}'
      ]
    }, { level: 1, compatibility: { properties: { shorterLengthUnits: true }, units: { in: false, pt: false } } })
  )
  .addBatch(
    optimizerContext('property name validation', {
      'trimmed': [
        'a{-webkit-:0 0 2px red}',
        ''
      ],
      'with incorrect characters': [
        'a{color+other:red}',
        ''
      ],
      'for chrome only': [
        'a{-chrome-:only(;color:red;)}',
        'a{-chrome-:only(;color:red;)}'
      ],
      'custom vendor prefix': [
        'a{-custom-color:red}',
        'a{-custom-color:red}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('quotes', {
      'font-family': [
        '.block{font-family:"Arial"}',
        '.block{font-family:Arial}'
      ],
      'variable': [
        '.block{--font-family:"Arial"}',
        '.block{--font-family:"Arial"}'
      ],
      'font-feature-settings': [
        '.block{font-feature-settings:"scmp" on}',
        '.block{font-feature-settings:"scmp" on}'
      ],
      '-webkit-font-feature-settings': [
        '.block{-webkit-font-feature-settings:"scmp","swsh" 2}',
        '.block{-webkit-font-feature-settings:"scmp","swsh" 2}'
      ],
      'grid': [
        '.block{grid:"header" 20% "nav" auto/auto}',
        '.block{grid:"header" 20% "nav" auto/auto}'
      ],
      'grid-template': [
        '.block{grid-template:"header" 20% "nav" auto}',
        '.block{grid-template:"header" 20% "nav" auto}'
      ],
      'grid-template-areas - single word': [
        '.block{grid-template-areas:"header" "nav" "body"}',
        '.block{grid-template-areas:"header" "nav" "body"}'
      ],
      'grid-template-areas - multiple words': [
        '.block{grid-template-areas:"header header" "nav" "body"}',
        '.block{grid-template-areas:"header header" "nav" "body"}'
      ],
      'vendor prefixed grid-template': [
        '.block{-ms-grid-template:"header" 20% "nav" auto}',
        '.block{-ms-grid-template:"header" 20% "nav" auto}'
      ]
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('variable declaration', {
      'with whitespace as value': [
        'a{--test: }',
        'a{--test: }'
      ],
      'multiple variables': [
        'a{--test1: ;--test2: }',
        'a{--test1: ;--test2: }'
      ],
    }, { level: 1 })
  )
  .addBatch(
    optimizerContext('@charset cleanup off', {
      'stays where it is': [
        '.block{color:#f10}@charset \'utf-8\';b{font-weight:bolder}',
        '.block{color:#f10}@charset \'utf-8\';b{font-weight:bolder}'
      ]
    }, { level: { 1: { cleanupCharsets: false } } })
  )
  .addBatch(
    optimizerContext('URL normalization off', {
      'stays as it is': [
        '.block{background:URL(image.png)}',
        '.block{background:URL(image.png)}'
      ]
    }, { rebase: false, level: { 1: { normalizeUrls: false } } })
  )
  .addBatch(
    optimizerContext('background optimizations off', {
      'stays as it is': [
        '.block{background:transparent}',
        '.block{background:transparent}'
      ]
    }, { level: { 1: { optimizeBackground: false } } })
  )
  .addBatch(
    optimizerContext('border-radius optimizations off', {
      'stays as it is': [
        '.block{border-radius:2px 3px/2px 3px}',
        '.block{border-radius:2px 3px/2px 3px}'
      ]
    }, { level: { 1: { optimizeBorderRadius: false } } })
  )
  .addBatch(
    optimizerContext('filter optimizations off', {
      'stays as it is': [
        '.block{filter:progid:DXImageTransform.Microsoft.Alpha(Opacity=80)}',
        '.block{filter:progid:DXImageTransform.Microsoft.Alpha(Opacity=80)}'
      ]
    }, { compatibility: 'ie9', level: { 1: { optimizeFilter: false } } })
  )
  .addBatch(
    optimizerContext('font optimizations off', {
      'stays as it is': [
        '.block{font:normal Arial,sans-serif}',
        '.block{font:normal Arial,sans-serif}'
      ]
    }, { level: { 1: { optimizeFont: false } } })
  )
  .addBatch(
    optimizerContext('font-weight optimizations off', {
      'stays as it is': [
        '.block{font-weight:bold}',
        '.block{font-weight:bold}'
      ],
      'stays as it is in font': [
        '.block{font:normal Arial,sans-serif}',
        '.block{font:normal Arial,sans-serif}'
      ]
    }, { level: { 1: { optimizeFontWeight: false } } })
  )
  .addBatch(
    optimizerContext('outline optimizations off', {
      'stays as it is': [
        '.block{outline:none}',
        '.block{outline:none}'
      ]
    }, { level: { 1: { optimizeOutline: false } } })
  )
  .addBatch(
    optimizerContext('negative padding optimizations off', {
      'stays as it is': [
        '.block{padding:-2px}',
        '.block{padding:-2px}'
      ]
    }, { level: { 1: { removeNegativePaddings: false } } })
  )
  .addBatch(
    optimizerContext('quotes optimizations off', {
      'stays as it is': [
        '.block{font:"Arial"}',
        '.block{font:"Arial"}'
      ]
    }, { level: { 1: { removeQuotes: false } } })
  )
  .addBatch(
    optimizerContext('whitespace optimizations off', {
      'stays as it is': [
        '.block{clip:rect(0, 0, 0, 0)}',
        '.block{clip:rect(0, 0, 0, 0)}'
      ]
    }, { level: { 1: { removeWhitespace: false } } })
  )
  .addBatch(
    optimizerContext('replace multiple zeros optimization off', {
      'stays as it is': [
        '.block{margin:0 0 0 0}',
        '.block{margin:0 0 0 0}'
      ]
    }, { level: { 1: { replaceMultipleZeros: false } } })
  )
  .addBatch(
    optimizerContext('replace time units optimizations off', {
      'stays as it is': [
          '.block{animation-duration:500ms}',
          '.block{animation-duration:500ms}'
      ]
    }, { level: { 1: { replaceTimeUnits: false } } })
  )
  .addBatch(
    optimizerContext('replace zero units optimizations off', {
      'stays as it is': [
          '.block{margin:010px}',
          '.block{margin:010px}'
      ]
    }, { level: { 1: { replaceZeroUnits: false } } })
  )
  .addBatch(
    optimizerContext('@layer statements', {
      'spaces around commas': [
        '@layer theme , layout,   utilities;',
        '@layer theme,layout,utilities;'
      ]
    })
  )
  .addBatch(
    optimizerContext('tidy at-rules optimizations off', {
      'stays as it is': [
          '@charset   "utf-8";',
          '@charset   "utf-8";'
      ]
    }, { level: { 1: { tidyAtRules: false } } })
  )
  .addBatch(
    optimizerContext('tidy block scopes optimizations off', {
      'stays as it is': [
          '@media ( min-width: 50px ){.block{color:red}}',
          '@media ( min-width: 50px ){.block{color:red}}'
      ]
    }, { level: { 1: { tidyBlockScopes: false } } })
  )
  .addBatch(
    optimizerContext('tidy block space after closing brace', {
      'removes space in @media': [
        '@media (min-width:50px) and print{.block{color:red}}',
        '@media (min-width:50px)and print{.block{color:red}}'
      ],
      'keeps space in @supports': [
        '@supports (filter:blur(1px)) or (-webkit-filter:blur(1px)){.block{color:red}}',
        '@supports (filter:blur(1px)) or (-webkit-filter:blur(1px)){.block{color:red}}'
      ]
    }, { compatibility: { properties: { spaceAfterClosingBrace: false } }, level: 1 })
  )
  .addBatch(
    optimizerContext('tidy block scopes optimizations off', {
      'stays as it is': [
          '.block > .another-block{color:red}',
          '.block > .another-block{color:red}'
      ]
    }, { level: { 1: { tidySelectors: false } } })
  )
  .addBatch(
    optimizerContext('all optimizations off via `all` keyword', {
      'stays as it is': [
          '.block > .another-block{animation-duration:500ms;font:"Arial";margin:010px}',
          '.block > .another-block{animation-duration:500ms;font:"Arial";margin:010px}'
      ]
    }, { level: { 1: { all: false } } })
  )
  .addBatch(
    optimizerContext('variable optimizations without optimizers given', {
      'removes whitespace': [
        '.block{--custom: #ff0000}',
        '.block{--custom:#ff0000}'
      ]
    })
  )
  .addBatch(
    optimizerContext('variable optimizations with optimizers given', {
      'optimizes colors': [
        '.block{--custom: #ff0000}',
        '.block{--custom:red}'
      ],
      'optimizes precision': [
        '.block{--custom: 0.12125111111rem}',
        '.block{--custom:0.121rem}'
      ]
    }, {level: { 1: { roundingPrecision: 3, variableValueOptimizers: [optimizers.color, optimizers.precision] } } })
  )
  .addBatch(
    optimizerContext('variable optimizations with optimizers given as strings', {
      'optimizes colors': [
        '.block{--custom: #ff0000}',
        '.block{--custom:red}'
      ],
      'optimizes precision': [
        '.block{--custom: 0.12125111111rem}',
        '.block{--custom:0.121rem}'
      ]
    }, {level: { 1: { roundingPrecision: 3, variableValueOptimizers: ['color', 'precision'] } } })
  )
  .addBatch(
    optimizerContext('variable optimizations with invalid optimizers', {
      'optimizes colors': [
        '.block{--custom: #ff0000}',
        '.block{--custom:#ff0000}'
      ],
      'optimizes precision': [
        '.block{--custom: 0.12125111111rem}',
        '.block{--custom:0.12125111111rem}'
      ]
    }, {level: { 1: { variableValueOptimizers: ['boom!'] } } })
  )
  .export(module);
