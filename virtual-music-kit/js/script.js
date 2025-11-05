import highlightNotes from './highlightNotes.js';
import validateNotes from './validateNotes.js';
import placeCaretAtEnd from './placeCaretAtEnd.js';
import createElement from './createElement.js';
import createButton from './createButton.js';
import playSound from './playSound.js';
import activateButton from './activateButton.js';
import createSequenceItem from './createSequenceItem.js';
import { pressedKeys, soundsArr, allowedNotes, state } from './constants.js';
import createPopup from './createPopup.js';
import normalizeKey from './normalizeKey.js';
import setPlaybackState from './setPlaybackState.js';

document.addEventListener("DOMContentLoaded", function () {
  const container = createElement('div', 'container');
  document.body.append(container);

  const soundsContainer = createElement('div', 'sound');
  container.append(soundsContainer);

  soundsArr.forEach((soundData) => {
    const soundWrapper = createElement('div', 'sound__wrapper');
    soundWrapper.dataset.note = soundData.note;

    const soundButton = createButton('sound__key', 'button', `<span class="sound__note">${soundData.note}</span><span class="sound__char">${soundData.key}</span>`);

    const soundEditBtn = createButton('sound__edit-btn', 'button', `Edit <br> <span class="sound__note--sm">${soundData.note}</span>`);

    soundWrapper.append(soundButton);
    soundWrapper.append(soundEditBtn);
    soundsContainer.append(soundWrapper);

    soundButton.addEventListener("mousedown", () => {
      if (!state.isSoundDisabled) {
        state.isSoundDisabled = true;
        soundButton.classList.add("active");
        playSound(`./assets/audio/${soundData.path}.mp3`);
      }
    });

    soundButton.addEventListener("mouseup", () => {
      soundButton.classList.remove("active");
        state.isSoundDisabled = false;
    });

    soundButton.addEventListener("mouseleave", () => {
      soundButton.classList.remove("active");
        state.isSoundDisabled = false;
    });

    soundWrapper.addEventListener("click", (e) => {
      /* if (e.target.closest('.sound__key') && !state.isSoundDisabled) {
        playSound(`./assets/audio/${soundData.path}.mp3`);
        activateButton(soundButton);
      } */
      if (e.target.closest('.sound__edit-btn')) {
        createPopup(soundData);
      }
    });
  });

  window.addEventListener('keydown', function(e) {
    if (state.isSoundDisabled || state.isEditing) return;

    state.isSoundDisabled = true;
    const key = normalizeKey(e.key);
    if (pressedKeys.has(key)) return;

    const currentSoundObj= soundsArr.find(el => el.key === key);
    if (!currentSoundObj) return;
    else {
      const musicPass = currentSoundObj.path;
      pressedKeys.add(key);
      const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(btn => btn.dataset.note === currentSoundObj.note);
      const currentSoundKey = currentSoundWrapper.querySelector('.sound__key');
      if (!currentSoundWrapper) return;
      currentSoundKey.classList.add('active');

      playSound(`./assets/audio/${musicPass}.mp3`);
    }
  });

  window.addEventListener('keyup', function(e) {
    const key = e.key;
    pressedKeys.delete(key);

    const currentSoundObj= soundsArr.find(el => el.key === key);
    if (!currentSoundObj) return;

    const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(btn => btn.dataset.note === currentSoundObj.note);
    const currentSoundKey = currentSoundWrapper.querySelector('.sound__key');
    if (!currentSoundWrapper) return;
    currentSoundKey.classList.remove('active');

    state.isSoundDisabled = false;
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
        buttonsWrapper.append(soundKey);
      }

      const templateForm = createElement('form', 'template__form');

      const templateLabel = createElement('label', 'template__label');
      templateLabel.textContent = 'Enter names of notes separated by whitespaces';
      templateLabel.htmlFor = 'template-input';

      const templateInput = createElement('div', 'template__input');
      templateInput.id = 'template-input';
      templateInput.setAttribute('contenteditable', 'true');
      templateInput.setAttribute('data-placeholder', 'do re mi fa sol la si');
      templateInput.focus();

      const templateLine = createElement('div', 'template__line');

      templateInput.addEventListener('input', function() {
        const text = templateInput.textContent;
        templateInput.innerHTML = highlightNotes(text);
        if (templateInput.innerHTML.includes('note--valid')) {
          const newNote = `<span class="template__line--note" data-note="${templateInput.textContent}" title="Click to Delete">${templateInput.textContent}</span> `;
          templateLine.innerHTML += newNote;
          const keys = document.querySelectorAll('.template__key');
          const currentKey = [...keys].find(k => k.dataset.note === templateInput.textContent)
          activateButton(currentKey);
          console.log(currentKey, templateInput.textContent)
        }
        placeCaretAtEnd(templateInput);
      });

      const templateAddBtn = createButton('template__add-btn', 'submit', '&#10003;');

      template.append(buttonsWrapper);
      templateForm.append(templateLabel, templateInput, templateAddBtn, templateLine);
      templateWrapper.append(templateCloseBtn, template, templateForm);
      sequenceWrapper.append(templateWrapper);

      templateForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const newSequenceText = sequenceWrapper.querySelector('.template__line').textContent.trim();
        if (newSequenceText === '') return;
        const id = state.userSequenceList.length + 1;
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




