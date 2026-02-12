import { StorageData, greetingMessage } from '../helpers/storage';
import {
  createInputGroup,
  createButtonElement,
  createElement,
} from '../utils/createElement';

export function renderLoginForm() {
  const loginContainer = createElement({
    tag: 'div',
    className: 'login',
    id: 'login-container',
  });

  const form = createElement({
    tag: 'form',
    className: 'form',
    id: 'login-form',
  });
  const firstNameGroup = createInputGroup({
    labelName: 'first-name',
    placeholder: 'Enter your first name',
    pattern: '[A-Z][A-Za-z\\-]{2,}',
    minlength: 3,
  });
  const surnameGroup = createInputGroup({
    labelName: 'surname',
    placeholder: 'Enter your surname',
    pattern: '[A-Z][A-Za-z\\-]{3,}',
    minlength: 4,
  });
  const logButton = createButtonElement({
    className: 'button',
    id: 'login-button',
    type: 'submit',
    text: 'Login',
    isDisabled: false,
  });
  const closeButton = createButtonElement({
    className: 'form__close',
    id: 'close-button',
    type: 'button',
    text: 'x',
    isDisabled: false,
  });

  closeButton.addEventListener('click', () => {
    loginContainer.classList.remove('login_active');
  });

  form.append(firstNameGroup, surnameGroup, logButton, closeButton);

  loginContainer.append(form);

  function checkFormValidity() {
    const loginButton = document.getElementById(
      'login-button',
    ) as HTMLButtonElement;
    if (!loginButton) return;

    loginButton.disabled = !form.checkValidity();
  }

  const firstNameInput = document.getElementById(
    'first-name',
  ) as HTMLInputElement;
  const surnameInput = document.getElementById('surname') as HTMLInputElement;

  if (firstNameInput) {
    firstNameInput.addEventListener('input', checkFormValidity);
  }
  if (surnameInput) {
    surnameInput.addEventListener('input', checkFormValidity);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.getElementById('first-name') as HTMLInputElement;
    const surInput = document.getElementById('surname') as HTMLInputElement;

    if (!nameInput || !surInput) {
      console.error('Input elements not found');
    } else {
      const formData: StorageData = {
        firstName: nameInput.value,
        surname: surInput.value,
      };

      loginContainer.classList.remove('login_active');

      const initScreen = document.getElementById('init-screen') as HTMLElement;
      if (initScreen) {
        initScreen.classList.remove('init_active');
      }

      const startScreen = document.getElementById(
        'start-screen',
      ) as HTMLElement;
      if (startScreen) {
        startScreen.classList.add('start_active');
      }

      localStorage.setItem('formData', JSON.stringify(formData));
      const headerMessage = document.querySelector(
        '#header-greeting',
      ) as HTMLElement;
      if (headerMessage) {
        headerMessage.textContent = greetingMessage();
      }

      const accessBtn = document.querySelector('#access-btn') as HTMLElement;
      if (accessBtn) {
        accessBtn.textContent = 'Log Out';
      }
    }
  });

  return loginContainer;
}
