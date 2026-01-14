import { createElement } from "../utils/createElement";
import { renderLoginForm } from "./renderLoginForm";

export function renderInitScreen () {
  const initEl = createElement({tag: 'section', className: 'init', id: 'init-screen'});

  //initEl.append(loginForm);
  return initEl;
}