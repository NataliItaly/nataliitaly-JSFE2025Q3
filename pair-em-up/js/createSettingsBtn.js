import createElement from "./createElement.js";

export default function createSettingsBtn() {
  const btn = createElement('button', 'settings__btn', '', [{id: 'open-settings'}, {'area-label': 'Open Settings'}]);
  btn.addEventListener('click', function() {
    document.querySelector('.settings').classList.toggle('settings--open');
  });

  return btn;
}