import createElement from "./createElement.js";

export default function createEmptyList() {
  const emptyList = createElement('p', 'sequence__empty-list');
  emptyList.textContent = `You don't have any sequence yet`;
  return emptyList;
}