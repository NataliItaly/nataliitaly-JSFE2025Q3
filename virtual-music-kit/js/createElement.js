export default function createElement(tag, elementClass) {
  const element = document.createElement(tag);
  element.classList.add(elementClass);
  return element;
}