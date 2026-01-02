import { createInputGroup, createButtonElement } from "./createElement";

async function loadComponent(id: string, path: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const res = await fetch(path);
  el.innerHTML = await res.text();

  if (id === "header-placeholder") {
    setupLoginButton();
  }
}

function setupLoginButton() {
  const loginButton = document.getElementById("login-btn") as HTMLButtonElement;
  const loginContainer = document.getElementById("login-container") as HTMLDivElement;

  if (!loginButton) return;

  loginButton.addEventListener("click", () => {
    loginContainer.classList.toggle('login_active');
    createLoginForm(loginContainer);
  });
}

function createLoginForm (loginContainer: HTMLDivElement) {
  if (loginContainer.innerHTML !== "") return;

  const form = document.createElement('form');
  form.id = 'login-form';
  form.classList.add('login__form');

  const firstNameGroup = createInputGroup({labelName: 'first-name', placeholder: 'Enter your first name'});
  const surnameGroup = createInputGroup({labelName: 'surname', placeholder: 'Enter your surname'});
  const logButton = createButtonElement({className: 'button', id: 'login-button', type: 'submit', text: 'Login', isDisabled: false})

  form.append(firstNameGroup, surnameGroup, logButton);

  loginContainer.append(form);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const firstNameInput = form.querySelector('#first-name') as HTMLInputElement | null;
    const surnameInput = form.querySelector('#surname') as HTMLInputElement | null;

    if (firstNameInput && surnameInput) {
      alert(`Welcome, ${firstNameInput.value} ${surnameInput.value}!`);
    } else {
      console.error('Input elements not found');
    }
  });
};

loadComponent('header-placeholder', './components/header.html');
loadComponent('footer-placeholder', './components/footer.html');

document.addEventListener("DOMContentLoaded", () => {
});
