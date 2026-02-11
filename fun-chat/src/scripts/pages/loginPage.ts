import { createElement } from "../utils/createElements"
import { authController } from "../auth/authController";
import { validateLogin, validatePassword } from "../utils/validateLogin";
import { showInputError } from "../utils/showInputError";
import { moveToAbout } from "../utils/moveToAbout";
import { displayErrorMessage } from "../utils/displayErrorMessage";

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
  loginBtn.style.marginBottom = '20px';

  const toAboutBtn = createElement({tag: 'button', className: 'header__about-btn', id: 'header-about-btn', text: 'About', attributes: {type: 'button'}})
  toAboutBtn.addEventListener('click', moveToAbout);

  form.append(nameRow, passwordRow, loginBtn, toAboutBtn);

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
    .catch((err: Error) => {
      console.error(err.message);
      displayErrorMessage('Authentification failed', err);
    });
  });

  login.append(form);

  return login;
}