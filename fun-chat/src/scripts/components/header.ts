import { createElement } from "../utils/createElements";
import { getUser } from "../states/userState";
import { authController } from "../auth/authController";

export function header() {
  const user = getUser()!;
  const header = createElement({tag: 'header', className: 'header', id: 'header'});
  const headerName = createElement({tag: 'div', className: 'header__name', id: 'header-name', text: `Welcome ${user.login || ''}`});
  const title = createElement({tag: 'h1', className: 'header__title', id: 'header-title', text: 'Fun Chat'});
  const logOutBtn = createElement({tag: 'button', className: 'header__btn', id: 'header-logout-btn', text: 'Logout'})
  header.append(headerName, title, logOutBtn);

  logOutBtn.addEventListener('click', async function() {
    try {
      authController.logout();
      sessionStorage.removeItem('currentUserId');
    } catch (e) {
      console.error('Logout failed:', e);
      alert((e as Error).message);
    }
  });

  return header;
}