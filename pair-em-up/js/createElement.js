export default function createElement(tag, className, text, attributes = []) {
  const element = document.createElement(tag);
  element.classList.add(className);
  element.textContent = text;

  if (attributes.length > 0) {
    for (let attribute of attributes ) {
      for (let key in attribute) {
        element.setAttribute(key, attribute[key])
      }
    }
  }
  return element;
}