import createElement from "./createElement.js";

export let isSoundOff = false;
export let isLightMode = false;

export default function createSettings() {
  const settings = createElement('div', 'settings', '');
  const settingsSounds = createElement('div', 'settings__sound', '');
  const settingsSoundsToggle = createElement('input', 'settings__sounds-toggle', '', [{type: 'checkbox'}, {id: 'sounds-toggle'}]);
  const settingsSoundsLabel = createElement('label', 'settings__sounds-label', '', [{for: 'sounds-toggle'}])
  settingsSounds.append(settingsSoundsToggle, settingsSoundsLabel);

  const savedSound = localStorage.getItem('isSoundOff');
  if (savedSound) {
    isSoundOff = savedSound === 'true';
    settingsSoundsToggle.checked = isSoundOff;
  }

  settingsSoundsToggle.addEventListener('change', function() {
    isSoundOff = this.checked;
  });

  const settingsMode = createElement('div', 'settings__mode', '');
  const settingsModeToggle = createElement('input', 'settings__mode-toggle', '', [{type: 'checkbox'}, {id: 'mode-toggle'}]);
  const settingsModeLabel = createElement('label', 'settings__mode-label', '', [{for: 'mode-toggle'}])
  settingsMode.append(settingsModeToggle, settingsModeLabel);

  const savedMode = localStorage.getItem('isLightMode');
  if (savedMode) {
    isLightMode = savedMode === 'true';
    settingsModeToggle.checked = isLightMode;
  }

  settingsModeToggle.addEventListener('change', function() {
    isLightMode = this.checked;
    if (isLightMode) {
      document.body.classList.add('light');
    }
    else {
      document.body.classList.remove('light');
    }
  });

  settings.append(settingsSounds, settingsMode);
  return settings;
}