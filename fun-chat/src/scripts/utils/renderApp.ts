import { renderPage } from "./renderPage";
import { getIsAuthenticated } from "../states/authState";
import { mainPage } from "../pages/mainPage";
import { loginPage } from "../pages/loginPage";

export async function renderApp() {
  console.log('auth', getIsAuthenticated())
   try {
    const page = getIsAuthenticated()
      ? await mainPage()
      : await loginPage();

    renderPage(page);
  } catch (err) {
    console.error('renderApp failed:', err);
  }
}