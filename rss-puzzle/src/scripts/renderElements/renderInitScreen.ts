import { createElement } from "../utils/createElement.js";
import { renderLoginForm } from "./renderLoginForm.js";

export function renderInitScreen () {
  const initEl = createElement({tag: 'section', className: 'init', id: 'init-screen'});
  const loginForm = renderLoginForm();
  initEl.append(loginForm);
  return initEl;
}