var LOGICAL_PROPERTY = /^(border|margin|padding)-(block|inline|(start|end)-(start|end))(-|$)/;
var INDEPENDENT_PROPERTY = /^border-(collapse|image|spacing)/;
var BORDER_COMPONENT = /-(color|style|width)$/;
var RADIUS = /-radius$/;

// Whether a logical property, e.g. `margin-inline`, may set the same thing as a physical one,
// e.g. `margin` or `margin-left`, in which case their order has to be kept
function overlapsLogicalProperty(logicalName, physicalName) {
  var match = LOGICAL_PROPERTY.exec(logicalName);
  var logicalComponent;
  var physicalComponent;

  if (!match || LOGICAL_PROPERTY.test(physicalName) || INDEPENDENT_PROPERTY.test(physicalName)) { return false; }
  if (physicalName != match[1] && physicalName.indexOf(match[1] + '-') !== 0) { return false; }
  if (RADIUS.test(logicalName) != RADIUS.test(physicalName)) { return false; }

  logicalComponent = BORDER_COMPONENT.exec(logicalName);
  physicalComponent = BORDER_COMPONENT.exec(physicalName);

  return !logicalComponent || !physicalComponent || logicalComponent[1] == physicalComponent[1];
}

module.exports = overlapsLogicalProperty;
