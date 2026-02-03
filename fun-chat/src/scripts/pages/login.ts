import { createElement } from "../utils/createElements"
import { wsClient } from "../services/wsClient";
import type { UserLoginRequest } from "../auth/authTypes";
import { authController } from "../auth/authController";

export function loginPage() {
  const login = createElement({tag: 'div', className: 'login', id: 'login'});
  const form = createElement({tag: 'form', className: 'login__form', id: 'login-form'});
  const nameInp = createElement({tag: 'input', className: 'login__input', id: 'login-name', attributes: {type: 'text'}});
  const passwordInp = createElement({tag: 'input', className: 'login__input', id: 'login-password', attributes: {type: 'password'}});
  const loginBtn = createElement({tag: 'button', className: 'login__btn', id: 'login-btn', text: 'Login', attributes: {type: 'submit'}});

  form.append(nameInp, passwordInp, loginBtn);

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    authController.login(nameInp.value.trim(), passwordInp.value.trim())
  });

  login.append(form);

  return login;
}