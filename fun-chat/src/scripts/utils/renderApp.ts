import { renderPage } from "./renderPage";
import { getIsAuthenticated } from "../states/authState";
import { mainPage } from "../pages/mainPage";
import { loginPage } from "../pages/loginPage";
import { displayErrorMessage } from "./displayErrorMessage";

export async function renderApp() {
   try {
    const page = getIsAuthenticated()
      ? await mainPage()
      : await loginPage();

    renderPage(page);
  } catch (err) {
    console.error('renderApp failed:', err);
    displayErrorMessage('Render page failed:', err);
  }
}