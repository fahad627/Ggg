export function element(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key,value] of Object.entries(attributes)) {
    if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2),value);
    else if (key === 'className') node.className = value;
    else if (key in node && !key.startsWith('aria-') && key !== 'list') node[key] = value;
    else if (value !== null && value !== undefined && value !== false) node.setAttribute(key, String(value));
  }
  for (const child of children.flat(Infinity)) {
    if (child !== null && child !== undefined && child !== false) node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

export function button(label, action, attributes = {}) {
  return element('button',{type:'button',...attributes,onclick:action},label);
}

export function field(label, input, hint) {
  input.setAttribute('aria-label', label);
  return element('label',{className:'field'},element('span',{},label),input,hint ? element('small',{},hint) : null);
}
