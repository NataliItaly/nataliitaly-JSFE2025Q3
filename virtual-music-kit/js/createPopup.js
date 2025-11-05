import { state } from "./constants.js";
import { soundsArr, ruToEnMap } from "./constants.js";
import createElement from "./createElement.js";
import createButton from "./createButton.js";
import createSequenceItem from "./createSequenceItem.js";

export default function createPopup(soundData) {
  state.isSoundDisabled = true;

  const popup = createElement('div', 'popup');
  const popupForm = createElement('form', 'popup__form');
  const popupText = createElement('p', 'popup__text');
  popupText.textContent = `Enter keyboard name to produce ${soundData.note} sound`;
  const popupInput = createElement('input', 'popup__input');
  popupInput.type = 'text';
  popupInput.maxlength = '1';
  popupInput.placeholder = soundData.key.toUpperCase();
  const popupComment = createElement('p', 'popup__comment');
  const popupBtn = createButton('popup__btn', 'submit', 'Done');

  popupForm.append(popupText, popupInput, popupComment, popupBtn);
  popup.append(popupForm);
  document.body.append(popup);
  setTimeout(() => popupInput.focus(), 0);

  popupInput.addEventListener('input', function(e) {
    let inputValue = e.target.value.toLowerCase().trim();

    // change russian letters to english
    if (ruToEnMap[inputValue]) {
      inputValue = ruToEnMap[value];
    }

    // only english letters are allowed, max 1 symbol
    inputValue = inputValue.replace(/[^a-z]/g, '').slice(0, 1);
    e.target.value = inputValue;

    if (soundsArr.some(el => el.key === inputValue)) {
      popupComment.textContent = 'This key is already taken. Choose another key';
    }
    else {
      popupComment.textContent = '';
    }
  });

  popup.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      popupForm.requestSubmit();
    }
  });

  popupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const inputValue = popupInput.value.toLowerCase().trim();

    if (!inputValue) {
      popup.remove();
      return;
    }

    if (!soundsArr.some(el => el.key === inputValue)) {
      state.isKeyChange = true;
      const oldKey = soundData.key;
      soundData.key = inputValue;
      localStorage.setItem('soundsArr', JSON.stringify(soundsArr));
      const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(wrapper => wrapper.dataset.note === soundData.note);
      currentSoundWrapper.dataset.key = inputValue;
      currentSoundWrapper.querySelector('.sound__char').textContent = inputValue;
      console.log(state.userSequenceList)

      state.userSequenceList = state.userSequenceList.map(seq => ({...seq, text: seq.text.split('').map(char => char === oldKey ? inputValue : char).join('')}));
      console.log(state.userSequenceList)
      localStorage.setItem('userList', JSON.stringify(state.userSequenceList));

      state.userSequenceList.forEach(seq => {
        const updatedItem = createSequenceItem(seq.id, seq.text);
        document.querySelector('.sequence__list').innerHTML = '';
        document.querySelector('.sequence__list').append(updatedItem);
      })



      popup.remove();
      state.isKeyChange = false;
      state.isSoundDisabled = false;
    }
  });

  return popup
}