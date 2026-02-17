import createElement from "./createElement.js";

export default function createButton(buttonClass, type, inner) {
  const button = createElement('button', buttonClass);
  button.type = type;
  button.innerHTML = inner;
  return button;
}