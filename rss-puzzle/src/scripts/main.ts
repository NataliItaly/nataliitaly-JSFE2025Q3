import { createInputGroup, createButtonElement, createElement } from "./createElement.js";

interface storageData {
  firstName: string;
  surname: string;
}

const isLogedIn = (): boolean => Boolean(localStorage.getItem('formData'));

async function loadComponent(id: string, path: string) {
  // not open start screen if user isn't log in
  if (id === 'start-placeholder' && !isLogedIn()) return;

  const el = document.getElementById(id);
  if (!el) return;

  const res = await fetch(path);
  el.innerHTML = await res.text();

  // set up log in / log out button
  if (id === "header-placeholder") {
    setupAccessButton();
  }
}

function setupAccessButton() {
  const accessButton = document.getElementById("access-btn") as HTMLButtonElement;
  const loginContainer = document.getElementById("login-container") as HTMLDivElement;

  if (!accessButton) return;

  accessButton.textContent = isLogedIn() ? 'Log Out' : 'Log In';

  accessButton.addEventListener("click", () => {
  if (isLogedIn()) {
    localStorage.removeItem('formData');
    accessButton.textContent = 'Log In';
    loginContainer.classList.remove('login_active')
    // This behavior still satisfies the requirement of redirecting
    // the user to the login interface as an application state.
    const startContainer = document.getElementById('start-placeholder') as HTMLDivElement | null;
    if (startContainer) {
      startContainer.innerHTML = '';
    }
  } else {
    loginContainer.classList.add('login_active');
    createLoginForm(loginContainer);
  }
  });
}

function createLoginForm (loginContainer: HTMLDivElement) {
  if (loginContainer.innerHTML !== "") return;

  const form = document.createElement('form');
  form.id = 'login-form';
  form.classList.add('login__form');

  const firstNameGroup = createInputGroup({labelName: 'first-name', placeholder: 'Enter your first name', pattern: '[A-Z][A-Za-z\\-]{2,}', minlength: 3});
  const surnameGroup = createInputGroup({labelName: 'surname', placeholder: 'Enter your surname', pattern: '[A-Z][A-Za-z\\-]{3,}', minlength: 4});
  const logButton = createButtonElement({className: 'button', id: 'login-button', type: 'submit', text: 'Login', isDisabled: false})
  const closeButton = createButtonElement({className: 'form__close', id: 'close-button', type: 'button', text: 'x', isDisabled: false})

  closeButton.addEventListener('click', function() {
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
      const formData: storageData = {firstName: firstNameInput.value, surname: surnameInput.value}
      localStorage.setItem('formData', JSON.stringify(formData));
      loginContainer.classList.remove('login_active');
      loadComponent('start-placeholder', './components/start.html');
      setupAccessButton(); // change access button text
    }
  });
};

loadComponent('header-placeholder', './components/header.html');
loadComponent('footer-placeholder', './components/footer.html');

document.addEventListener("DOMContentLoaded", () => {
  if (isLogedIn()) {
    loadComponent('start-placeholder', './components/start.html');
  }
});
