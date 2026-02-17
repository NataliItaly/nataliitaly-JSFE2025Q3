import createButton from "./createButton.js";
import createElement from "./createElement.js";

export default function createNotesTemplate() {
  const template = createElement('div', 'template');

  for (let i = 0; i < 5; i += 1) {
    const stringTemplate = createElement('p', 'template__string');
    template.append(stringTemplate);
  }

  const buttonsWrapper = createElement('div', 'template__buttons');

  const templateExplain = createElement('p', 'template__explain');
  templateExplain.textContent = 'Choose music key and click on it';
  buttonsWrapper.append(templateExplain);

  for (let i = 0; i < soundsArr.length; i += 1) {
    const soundKey = createButton('template__key', 'button', '');
    soundKey.dataset.note = soundsArr[i].note;
    soundKey.dataset.key = soundsArr[i].key;
    buttonsWrapper.append(soundKey);
  }

  template.append(buttonsWrapper);
  return template;
}