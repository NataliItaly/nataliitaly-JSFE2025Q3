import { createElement } from "../utils/createElements";
import { getUser } from "../states/userState";

export function header() {
  const header = createElement({tag: 'header', className: 'header', id: 'header', text: 'Logout'});
  const headerName = createElement({tag: 'div', className: 'header__name', id: 'header-name', text: String(getUser())});
  const logOutBtn = createElement({tag: 'button', className: 'header__btn', id: 'header-logout-btn'})
  header.append(headerName, logOutBtn);

  return header;
}