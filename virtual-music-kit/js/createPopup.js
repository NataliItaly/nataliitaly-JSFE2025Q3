import { state } from "./constants.js";
import { soundsArr } from "./constants.js";
import createElement from "./createElement.js";
import createButton from "./createButton.js";

export default function createPopup(soundData) {
  state.isPopupOpen = true;
    const popup = createElement('div', 'popup');
    const popupForm = createElement('form', 'popup__form');
    const popupText = createElement('p', 'popup__text');
    popupText.textContent = `Enter keyboard name to produce ${soundData.note} sound`;
    const popupInput = createElement('input', 'popup__input');
    popupInput.type = 'text';
    popupInput.required = true;
    const popupComment = createElement('p', 'popup__comment');
    const popupBtn = createButton('popup__btn', 'submit', 'Done');

    popupForm.append(popupText, popupInput, popupComment, popupBtn);
    popup.append(popupForm);
    document.body.append(popup);

    popupInput.addEventListener('input', function(e) {
      const inputValue = e.target.value.trim();

      if (soundsArr.some(el => el.key === inputValue)) {
        popupComment.textContent = 'This key is already taken. Choose another key';
      }
      else {
        popupComment.textContent = '';
      }
    });

    popupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const inputValue = popupInput.value.trim();

      if (!inputValue) return;
      if (!soundsArr.some(el => el.key === inputValue)) {
        state.isKeyChange = true;
        soundData.key = inputValue;
        localStorage.setItem('soundsArr', JSON.stringify(soundsArr));
        const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(wrapper => wrapper.dataset.note === soundData.note);
        currentSoundWrapper.dataset.key = inputValue;
        currentSoundWrapper.querySelector('.sound__char').textContent = inputValue;
        popup.remove();
        state.isKeyChange = false;
        state.isPopupOpen = false;
      }
    });

  return popup
}