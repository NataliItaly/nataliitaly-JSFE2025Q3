const pressedKeys = new Set();
let isPopupOpen = false;
let isEditing = false;
let isKeyChange = false;

import highlightNotes from './highlightNotes.js';
import validateNotes from './validateNotes.js';
import placeCaretAtEnd from './placeCaretAtEnd.js';
import createElement from './createElement.js';
import createButton from './createButton.js';

const soundsArr = JSON.parse(localStorage.getItem('soundsArr')) || [
    { key: 'a', note: 'do', path: '1.do' },
    { key: 's', note: 're', path: '2.re' },
    { key: 'd', note: 'mi', path: '3.mi' },
    { key: 'f', note: 'fa', path: '4.fa' },
    { key: 'g', note: 'sol', path: '5.sol' },
    { key: 'h', note: 'la', path: '6.la' },
    { key: 'j', note: 'si', path: '7.si' },
  ];

let userSequenceList = JSON.parse(localStorage.getItem('userList')) || [{id: '1', text: 'Do Re Mi Fa Sol'}];



function playSound(soundFile) {
  const audio = new Audio(soundFile);
  audio.play();
}

function activateButton(button) {
  button.classList.add("active");
  setTimeout(() => button.classList.remove("active"), 500);
}

function createEmptyList() {
  const emptyList = createElement('p', 'sequence__empty-list');
  emptyList.textContent = `You don't have any sequence yet`;
  return emptyList;
}

function createSequenceItem(id, text) {
  const sequenceItem = createElement('li', 'sequence__item');
  sequenceItem.dataset.id = id;

  const createSequenceBlock = (text) => {
    const sequenceItemBlock = createElement('div', 'sequence__item-block');

    const sequenceItemText = createElement('p', 'sequence__item-text');
    sequenceItemText.textContent = text;
    sequenceItemText.dataset.sequence = text;

    const sequencePlayBtn = createButton('sequence__play-btn', 'button', '<span>&#9658;</span>');
    const sequenceEditBtn = createButton('sequence__edit-btn', 'button', '<span>&#9998;</span>');
    const sequenceDeleteBtn = createButton('sequence__delete-btn', 'button', '<span>&#10006;</span>');

    sequenceItemBlock.append(sequenceItemText, sequencePlayBtn, sequenceEditBtn, sequenceDeleteBtn);
    return sequenceItemBlock;
  }
  sequenceItem.append(createSequenceBlock(text));

  sequenceItem.addEventListener('click', function(e) {
    if (e.target.closest('.sequence__delete-btn')) {
      const id = e.target.closest('.sequence__item').dataset.id;
      userSequenceList = userSequenceList.filter(el => el.id != id);
      localStorage.setItem('userList', JSON.stringify(userSequenceList));
      if (userSequenceList.length === 0) {
        e.target.closest('.sequence').append(createEmptyList());
      }
      this.remove();
      return;
    }

    if (e.target.closest('.sequence__edit-btn')) {
      isEditing = true;
      const block = e.target.closest('.sequence__item-block');
      const textEl = block.querySelector('.sequence__item-text');

      const sequenceEditWrapper = createElement('p', 'sequence__edit-wrapper');

      const sequenceItemInput = createElement('input', 'sequence__item-input');
      sequenceItemInput.type = 'text';
      sequenceItemInput.value = textEl.textContent;

      const sequenceOkBtn = createButton('sequence__ok-btn', 'button', '<span>&#10004;</span>');

      sequenceEditWrapper.append(sequenceItemInput, sequenceOkBtn);
      block.replaceWith(sequenceEditWrapper);

      return;
    }

    if (e.target.closest('.sequence__ok-btn')) {
      const id = e.target.closest('.sequence__item').dataset.id;
      const sequenceEditWrapper = e.target.closest('.sequence__edit-wrapper');
      const input = sequenceEditWrapper.querySelector('.sequence__item-input');
      const newSequenceData = input.value.trim();

      const newBlock = createSequenceBlock(newSequenceData);
      sequenceEditWrapper.replaceWith(newBlock);

      const currentIndex = userSequenceList.findIndex(el => el.id === id);
      if (currentIndex === -1) return;
      userSequenceList[currentIndex].text = newSequenceData;
      localStorage.setItem('userList', JSON.stringify(userSequenceList));

      isEditing = false;

      return;
    }

    if (e.target.closest('.sequence__play-btn')) {
      const currentId = e.target.closest('.sequence__item').dataset.id;
      const currentSequenceNotes = userSequenceList.find(el => el.id == currentId).text.split(' ');
      currentSequenceNotes.forEach((note, index) => {
        const musicPass = soundsArr.find(el => el.note === note.toLowerCase())?.path;

        setTimeout(() => {
          playSound(`./assets/audio/${musicPass}.mp3`);
          const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(btn => btn.dataset.note === note);
          const currentSoundKey = currentSoundWrapper.querySelector('.sound__key');
          activateButton(currentSoundKey);
        }, index * 500);
      });

      return;
    }
  });

  return sequenceItem;
}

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

    soundWrapper.addEventListener("click", (e) => {
      if (e.target.closest('.sound__key')) {
        playSound(`./assets/audio/${soundData.path}.mp3`);
        activateButton(soundButton);
      }
      else if (e.target.closest('.sound__edit-btn')) {
        isPopupOpen = true;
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
            isKeyChange = true;
            soundData.key = inputValue;
            localStorage.setItem('soundsArr', JSON.stringify(soundsArr));
            const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(wrapper => wrapper.dataset.note === soundData.note);
            currentSoundWrapper.dataset.key = inputValue;
            currentSoundWrapper.querySelector('.sound__char').textContent = inputValue;
            popup.remove();
            isKeyChange = false;
            isPopupOpen = false;
          }
        });
      }
    });
  });

  window.addEventListener('keydown', function(e) {
    if (isPopupOpen || isEditing) return;
    const key = e.key;
    if (pressedKeys.has(key)) return;

    const currentSoundObj= soundsArr.find(el => el.key === key);
    if (!currentSoundObj) return;
    else {
      const musicPass = currentSoundObj.path;
      pressedKeys.add(key);
      const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(btn => btn.dataset.note === currentSoundObj.note);
      const currentSoundKey = currentSoundWrapper.querySelector('.sound__key');
      if (!currentSoundWrapper) return;

      playSound(`./assets/audio/${musicPass}.mp3`);
      activateButton(currentSoundKey);
    }
  });

  window.addEventListener('keyup', function(e) {
    const key = e.key;
    pressedKeys.delete(key);
  });

  const sequenceWrapper = createElement('div', 'sequence');

  const sequenceTitle = createElement('h2', 'sequence__title');
  sequenceTitle.innerHTML = '<span>Your sequences</span><span class="sequence__span">&#9660;</span>';

  const sequenceAddBtn = createButton('sequence__add-btn', 'button', 'Add new sequence <span class="sequence__span">+</span>');

  sequenceWrapper.append(sequenceTitle, sequenceAddBtn);

  const sequenceList = createElement('ul', 'sequence__list');
  sequenceWrapper.append(sequenceList);

  if (userSequenceList.length > 0) {
    userSequenceList.forEach((el) => {
      const sequenceItem = createSequenceItem(el.id, el.text);
      sequenceList.append(sequenceItem);
    });
  } else {
    sequenceWrapper.append(createEmptyList());
  }

  document.querySelector('.container').append(sequenceWrapper);

  sequenceWrapper.addEventListener('click', function(e) {
    if (e.target.closest('.sequence__add-btn')) {
      isEditing = true;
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
        const id = userSequenceList.length + 1;
        const newSequenceItem = createSequenceItem(id, newSequenceText);
        sequenceWrapper.querySelector('.sequence__list').prepend(newSequenceItem);
        sequenceWrapper.querySelector('.template__wrapper').remove();
        if (sequenceWrapper.querySelector('.sequence__empty-list')) {
          sequenceWrapper.querySelector('.sequence__empty-list').remove();
        }
        userSequenceList.push({id, text: newSequenceText});
        localStorage.setItem('userList', JSON.stringify(userSequenceList));
        isEditing = false;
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




