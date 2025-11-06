import createElement from './createElement.js';
import createButton from './createButton.js';
import playSound from './playSound.js';
import createSequenceItem from './createSequenceItem.js';
import { pressedKeys, soundsArr, state } from './constants.js';
import createPopup from './createPopup.js';
import normalizeKey from './normalizeKey.js';
import createEmptyList from './createEmptyList.js';

let activeKey = null; // current active key
let activeButton = null;

document.addEventListener("DOMContentLoaded", function () {
  const container = createElement('div', 'container');
  document.body.append(container);

  const soundsContainer = createElement('div', 'sound');
  container.append(soundsContainer);

  soundsArr.forEach((soundData) => {
    const soundWrapper = createElement('div', 'sound__wrapper');
    soundWrapper.dataset.note = soundData.note;
    soundWrapper.dataset.key = soundData.key;

    const soundButton = createButton('sound__key', 'button', `<span class="sound__note">${soundData.note}</span><span class="sound__char">${soundData.key}</span>`);

    const soundEditBtn = createButton('sound__edit-btn', 'button', `Edit <br> <span class="sound__note--sm">${soundData.note}</span>`);

    soundWrapper.append(soundButton);
    soundWrapper.append(soundEditBtn);
    soundsContainer.append(soundWrapper);

    soundButton.addEventListener("mousedown", () => {
      /*if (state.isSoundDisabled || state.isEditing) return;

      if (!state.isSoundDisabled) {
        state.isSoundDisabled = true;
        soundButton.classList.add("active");
        playSound(`./assets/audio/${soundData.path}.mp3`);
      }*/
      if (activeKey) return;

      activeKey = soundData.key;
      activeButton = soundButton;
      soundButton.classList.add('active');
      playSound(`./assets/audio/${soundData.path}.mp3`);
    });

     const releaseMouse = () => {
    if (activeKey === soundData.key) {
      soundButton.classList.remove('active');
      activeKey = null;
      activeButton = null;
    }
  };

  soundButton.addEventListener('mouseup', releaseMouse);
  soundButton.addEventListener('mouseleave', releaseMouse);

    /*soundButton.addEventListener("mouseup", () => {
      soundButton.classList.remove("active");
        state.isSoundDisabled = false;
    });

    soundButton.addEventListener("mouseleave", () => {
      soundButton.classList.remove("active");
        state.isSoundDisabled = false;
    });*/

    soundWrapper.addEventListener("click", (e) => {
      if (e.target.closest('.sound__edit-btn')) {
        createPopup(soundData);
      }
    });
  });

  window.addEventListener('keydown', function(e) {
    const key = normalizeKey(e.key);
    if (activeKey) return;
    //if (pressedKeys.has(key)) return;

    const currentSoundObj= soundsArr.find(el => el.key === key);
    if (!currentSoundObj) return;

    const musicPass = currentSoundObj.path;
    //pressedKeys.add(key);
    const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(btn => btn.dataset.note === currentSoundObj.note);
    if (!currentSoundWrapper) return;

    const currentSoundKey = currentSoundWrapper.querySelector('.sound__key');
    activeKey = key;
    activeButton = currentSoundKey;
    currentSoundKey.classList.add('active');

    playSound(`./assets/audio/${musicPass}.mp3`);
  });

  window.addEventListener('keyup', function(e) {
    const key = normalizeKey(e.key);
    if (key === activeKey && activeButton) {
      activeButton.classList.remove('active');
      activeKey = null;
      activeButton = null;
    }
    /*state.isSoundDisabled = false;
    pressedKeys.delete(key);

    const currentSoundObj= soundsArr.find(el => el.key === key);
    if (!currentSoundObj) return;

    const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(btn => btn.dataset.note === currentSoundObj.note);
    const currentSoundKey = currentSoundWrapper.querySelector('.sound__key');
    if (!currentSoundWrapper) return;
    currentSoundKey.classList.remove('active');*/

  });

  const sequenceWrapper = createElement('div', 'sequence');

  const sequenceTitle = createElement('h2', 'sequence__title');
  sequenceTitle.innerHTML = '<span>Your sequences</span><span class="sequence__span">&#9660;</span>';

  const sequenceAddBtn = createButton('sequence__add-btn', 'button', 'Add new sequence <span class="sequence__span">+</span>');

  sequenceWrapper.append(sequenceTitle, sequenceAddBtn);

  const sequenceList = createElement('ul', 'sequence__list');
  sequenceWrapper.append(sequenceList);

  if (state.userSequenceList.length > 0) {
    state.userSequenceList.forEach((el) => {
      const sequenceItem = createSequenceItem(el.id, el.text);
      sequenceList.append(sequenceItem);
    });
  } else {
    sequenceWrapper.append(createEmptyList());
  }

  document.querySelector('.container').append(sequenceWrapper);

  sequenceWrapper.addEventListener('click', function(e) {
    if (e.target.closest('.sequence__add-btn')) {
      state.isEditing = true;
      const templateWrapper = createElement('div', 'template__wrapper');

      const templateCloseBtn = createButton('template__close-btn', 'button', '<span>&#10006;</span>');

      const templateForm = createElement('form', 'template__form');

      const assignedKeys = soundsArr.map(el => el.key.toLowerCase()).join('');
      const maxLength = assignedKeys.length * 2;

      const templateLabel = createElement('label', 'template__label');
      templateLabel.textContent = `Enter a sequence using the assigned keys: ${assignedKeys}`;
      templateLabel.htmlFor = 'template-input';

      const templateInput = createElement('input', 'template__input');
      templateInput.type = 'text';
      templateInput.id = 'template-input';
      templateInput.setAttribute('placeholder', assignedKeys);
      templateInput.focus();

      const templateLine = createElement('div', 'template__line');
      const templateNotesLine = createElement('p', 'template__notes-line');
      const templateKeysLine = createElement('p', 'template__keys-line');
      templateLine.append(templateNotesLine, templateKeysLine);


      templateInput.addEventListener('input', function(e) {
        let value = e.target.value;
        value = value.replace(/\s+/g, '');
        value = value
          .split('')
          .filter(ch => assignedKeys.includes(ch.toLowerCase()))
          .join('');

        if (value.length > maxLength) {
          value = value.slice(0, maxLength);
        }

        templateKeysLine.textContent = value;

        e.target.value = value;
      });

      const templateAddBtn = createButton('template__add-btn', 'submit', '&#10003;');

      templateForm.append(templateLabel, templateInput, templateAddBtn, templateLine);
      templateWrapper.append(templateCloseBtn, templateForm);
      sequenceWrapper.append(templateWrapper);

      templateForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const newSequenceText = templateInput.value.trim();
        if (newSequenceText === '') return;
        const id = Date.now();
        const newSequenceItem = createSequenceItem(id, newSequenceText);
        sequenceWrapper.querySelector('.sequence__list').prepend(newSequenceItem);
        sequenceWrapper.querySelector('.template__wrapper').remove();
        if (sequenceWrapper.querySelector('.sequence__empty-list')) {
          sequenceWrapper.querySelector('.sequence__empty-list').remove();
        }
        state.userSequenceList.push({id, text: newSequenceText});
        localStorage.setItem('userList', JSON.stringify(state.userSequenceList));
        state.isEditing = false;
      });
    }

    if (e.target.closest('.template__close-btn')) {
      const currentTemplate = e.target.closest('.template__wrapper');
      currentTemplate.remove();
    }

    if (e.target.closest('.template__key')) {
      const key = e.target.closest('.template__key').dataset.note;
      const line = sequenceWrapper.querySelector('.template__line');
      const newTemplate = [];
      newTemplate.push(key);
      line.textContent += ' ' + key;
    }
  });
});




