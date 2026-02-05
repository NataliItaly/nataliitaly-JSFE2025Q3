import { createElement } from "../utils/createElements";
import { getUser, setUser } from "../states/userState";
import { setIsAuthenticated } from "../states/authState";
import { renderPage } from "../utils/renderPage";
import { loginPage } from "../pages/loginPage";
import { authController } from "../auth/authController";

export function header() {
  const user = getUser();
  //console.log(user)  // null
  if (!user) {
    return createElement({ tag: 'header', className: 'header' });
  }
  const header = createElement({tag: 'header', className: 'header', id: 'header'});
  //console.log('header', getUser());
  const headerName = createElement({tag: 'div', className: 'header__name', id: 'header-name', text: `Welcome ${user.login}` || ''});
  const logOutBtn = createElement({tag: 'button', className: 'header__btn', id: 'header-logout-btn', text: 'Logout'})
  header.append(headerName, logOutBtn);

  logOutBtn.addEventListener('click', async function() {
    try {
      await authController.logout()
      //setUser({login: '', isLogined: false});
      setIsAuthenticated(false);
      localStorage.removeItem('currentUser');
      renderPage(loginPage());
    } catch (e) {
      console.error('Logout failed:', e);
      alert((e as Error).message);
    }
  });

  return header;
}