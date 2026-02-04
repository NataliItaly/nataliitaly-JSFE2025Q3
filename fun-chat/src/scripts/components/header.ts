import { createElement } from "../utils/createElements";
import { getUser, setUser } from "../states/userState";
import { setIsAuthenticated } from "../states/authState";
import { renderPage } from "../utils/renderPage";
import { loginPage } from "../pages/loginPage";

export function header() {
  const header = createElement({tag: 'header', className: 'header', id: 'header'});
  console.log('header', getUser());
  const headerName = createElement({tag: 'div', className: 'header__name', id: 'header-name', text: `Wellcome ${getUser().login}`});
  const logOutBtn = createElement({tag: 'button', className: 'header__btn', id: 'header-logout-btn', text: 'Logout'})
  header.append(headerName, logOutBtn);

  logOutBtn.addEventListener('click', function() {
    setUser({login: '', isLogined: false});
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
    renderPage(loginPage());
  });

  return header;
}