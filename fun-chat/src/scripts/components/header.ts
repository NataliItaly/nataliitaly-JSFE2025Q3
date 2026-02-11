import { createElement } from "../utils/createElements";
import { getUser } from "../states/userState";
import { authController } from "../auth/authController";
import { moveToAbout } from "../utils/moveToAbout";
import { displayErrorMessage } from "../utils/displayErrorMessage";

export function header() {
  const user = getUser()!;
  const header = createElement({tag: 'header', className: 'header', id: 'header'});
  const headerNav = createElement({tag: 'nav', className: 'header__nav', id: 'header-nav'});

  const headerName = createElement({tag: 'div', className: 'header__name', id: 'header-name', text: `Welcome ${user.login || ''}`});
  const title = createElement({tag: 'h1', className: 'header__title', id: 'header-title', text: 'Fun Chat'});
  const logOutBtn = createElement({tag: 'button', className: 'header__btn', id: 'header-logout-btn', text: 'Logout'})
  const toAboutBtn = createElement({tag: 'button', className: 'header__about-btn', id: 'header-about-btn', text: 'About', attributes: {type: 'button'}})
  headerNav.append(headerName, title, toAboutBtn, logOutBtn)

  header.append(headerNav);

  toAboutBtn.addEventListener('click', moveToAbout);

  logOutBtn.addEventListener('click', async function() {
    try {
      authController.logout();
      sessionStorage.removeItem('currentUserId');
    } catch (err: unknown) {
      console.error('Logout failed:', err);
      displayErrorMessage('Logout failed:', err );
    }
  });

  return header;
}