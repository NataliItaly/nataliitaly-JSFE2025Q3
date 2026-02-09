import { renderPage } from "./renderPage";
import { getIsAuthenticated } from "../states/authState";
import { mainPage } from "../pages/mainPage";
import { loginPage } from "../pages/loginPage";
import { subscribe } from "../states/stateListeners";
import { getDialogState } from "../states/dialogState";
import { dialog } from "../components/dialog";

export async function renderApp() {
   try {
    //console.log('render app');

    const page = getIsAuthenticated()
      ? await mainPage()
      : await loginPage();

    //console.log('page resolved', page);

    renderPage(page);


  } catch (err) {
    console.error('renderApp failed:', err);
  }
}
   // Этот код не запускается:
    /* const messagesList = dialogEl.querySelector('.dialog__messages')!;
    messagesList.append(message(newMessage)); */