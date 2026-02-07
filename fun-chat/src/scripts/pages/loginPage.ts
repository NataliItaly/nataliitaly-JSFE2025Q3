import { createElement } from "../utils/createElements"
import { wsClient } from "../services/wsClient";
import type { UserLoginRequest } from "../auth/authTypes";
import { authController } from "../auth/authController";
import { validateLogin, validatePassword } from "../utils/validateLogin";
import { showInputError } from "../utils/showInputError";
import { renderPage } from "../utils/renderPage";
import { mainPage } from "./mainPage";

export function loginPage() {
  const login = createElement({tag: 'div', className: 'login', id: 'login'});
  const form = createElement({tag: 'form', className: 'login__form', id: 'login-form'});
  const nameRow = createElement({tag: 'div', className: 'login__row', id: 'name-form-row'});
  const nameInp = createElement({tag: 'input', className: 'login__input', id: 'login-name', attributes: {type: 'text'}});
  const nameErMessage = createElement({tag: 'p', className: 'login__input-error', id: 'name-error'});
  nameRow.append(nameInp, nameErMessage);

  const passwordRow = createElement({tag: 'div', className: 'login__row', id: 'password-form-row'});
  const passwordInp = createElement({tag: 'input', className: 'login__input', id: 'login-password', attributes: {type: 'password'}});
  const passwordErMessage = createElement({tag: 'p', className: 'login__input-error', id: 'password-error'});
  passwordRow.append(passwordInp, passwordErMessage);

  const loginBtn = createElement({tag: 'button', className: 'login__btn', id: 'login-btn', text: 'Login', attributes: {type: 'submit'}});

  form.append(nameRow, passwordRow, loginBtn);

  [nameInp, passwordInp].forEach(inp => {
    inp.addEventListener('input', function() {
      const errMessage = inp.nextSibling;
      if (!errMessage) {
        throw new Error('Error message element info was not found');
      }
      errMessage.textContent = '';
    });
  })

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const nameValue = nameInp.value.trim();
    const passwordValue = passwordInp.value.trim();

    const loginError = validateLogin(nameValue, passwordValue);
    const passwordError = validatePassword(passwordValue);

    if (loginError || passwordError) {
      showInputError();
      return;
    }

    authController.login(nameValue, passwordValue)
    /* .then(() => {
      renderPage(mainPage());
    }) */
    .catch((err: Error) => {
      //renderPage(mainPage())
      console.error(err.message);
    })
  });

  login.append(form);

  return login;
}