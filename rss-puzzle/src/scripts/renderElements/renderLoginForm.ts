import { StorageData, isLoggedIn, greetingMessage} from "../helpers/storage.js";
import { createInputGroup, createButtonElement, createElement } from "../utils/createElement.js";
import { renderStartScreen } from "./renderStartScreen.js";

export function renderLoginForm () {
  const loggedIn = isLoggedIn();
  console.log('is logged from form', loggedIn)

  const loginContainer = createElement({tag: 'div', className: 'login', id: 'login-container'});

  const form = createElement({tag: 'form', className: 'form', id: 'login-form'});
  const firstNameGroup = createInputGroup({labelName: 'first-name', placeholder: 'Enter your first name', pattern: '[A-Z][A-Za-z\\-]{2,}', minlength: 3});
  const surnameGroup = createInputGroup({labelName: 'surname', placeholder: 'Enter your surname', pattern: '[A-Z][A-Za-z\\-]{3,}', minlength: 4});
  const logButton = createButtonElement({className: 'button', id: 'login-button', type: 'submit', text: 'Login', isDisabled: false})
  const closeButton = createButtonElement({className: 'form__close', id: 'close-button', type: 'button', text: 'x', isDisabled: false})

  closeButton.addEventListener('click', function(e) {
    loginContainer.classList.remove('login_active');
  });

  form.append(firstNameGroup, surnameGroup, logButton, closeButton);

  loginContainer.append(form);

  const firstNameInput = document.getElementById('first-name') as HTMLInputElement | null;
  const surnameInput = document.getElementById('surname') as HTMLInputElement | null;

  if (firstNameInput) {
    firstNameInput.addEventListener('input', checkFormValidity);
  }
  if (surnameInput) {
    surnameInput.addEventListener('input', checkFormValidity);
  }

  function checkFormValidity() {
    const loginButton = document.getElementById('login-button') as HTMLButtonElement | null;
    if (!loginButton) return;

    loginButton.disabled = !form.checkValidity();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const firstNameInput = form.querySelector('#first-name') as HTMLInputElement | null;
    const surnameInput = form.querySelector('#surname') as HTMLInputElement | null;

    if (!firstNameInput || !surnameInput) {
      console.error('Input elements not found');
    } else {
      const formData: StorageData = {firstName: firstNameInput.value, surname: surnameInput.value}

      loginContainer.classList.remove('login_active');

      const initScreen = document.getElementById('init-screen') as HTMLElement | null;
      if (initScreen) {
        initScreen.classList.remove('init_active');
      }

      const startScreen = document.getElementById('start-screen') as HTMLElement | null;
      if (startScreen) {
        startScreen.classList.add('start_active');
      }

      localStorage.setItem('formData', JSON.stringify(formData));
      const headerMessage = document.querySelector('#header-greeting') as HTMLElement | null;
      if (headerMessage) {
        headerMessage.textContent = greetingMessage();
      }

      const accessBtn = document.querySelector('#access-btn') as HTMLElement | null;
      if (accessBtn) {
        accessBtn.textContent = 'Log Out';
      }
    }
  });

  return loginContainer;
};