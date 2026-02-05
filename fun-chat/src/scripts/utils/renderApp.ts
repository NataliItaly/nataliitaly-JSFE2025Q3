import { renderPage } from "./renderPage";
import { getIsAuthenticated } from "../states/authState";
import { mainPage } from "../pages/mainPage";
import { loginPage } from "../pages/loginPage";
import { loadUserFromStorage } from "../states/userState";

export function renderApp() {
  renderPage(
    getIsAuthenticated()
      ? mainPage()
      : loginPage()
  );
}

 /* const isAuth = loadUserFromStorage();
  console.log('auth after load', getIsAuthenticated());
  if (isAuth) {
    renderPage(mainPage());
  } else {
    renderPage(loginPage())
  } */