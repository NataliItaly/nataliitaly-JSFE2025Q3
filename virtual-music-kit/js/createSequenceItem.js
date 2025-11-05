import createElement from "./createElement.js";
import createButton from "./createButton.js";
import {state} from './constants.js';
import { soundsArr } from "./constants.js";
import setPlaybackState from "./setPlaybackState.js";

export default function createSequenceItem(id, text) {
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

  sequenceItem.addEventListener('click', async function(e) {
    if (e.target.closest('.sequence__delete-btn')) {
      const id = e.target.closest('.sequence__item').dataset.id;
      state.userSequenceList = state.userSequenceList.filter(el => el.id != id);
      localStorage.setItem('userList', JSON.stringify(state.userSequenceList));
      if (state.userSequenceList.length === 0) {
        e.target.closest('.sequence').append(createEmptyList());
      }
      this.remove();
      return;
    }

    if (e.target.closest('.sequence__edit-btn')) {
      if (!state.isSoundDisabled) {
        state.isEditing = true;
        state.isSoundDisabled = true;
        const block = e.target.closest('.sequence__item-block');
        const textEl = block.querySelector('.sequence__item-text');

        const sequenceEditWrapper = createElement('p', 'sequence__edit-wrapper');

        const sequenceItemInput = createElement('input', 'sequence__item-input');
        sequenceItemInput.type = 'text';
        sequenceItemInput.value = textEl.textContent;

        const sequenceOkBtn = createButton('sequence__ok-btn', 'button', '<span>&#10004;</span>');

        sequenceEditWrapper.append(sequenceItemInput, sequenceOkBtn);
        block.replaceWith(sequenceEditWrapper);

        state.isSoundDisabled = false;
        return;
      }
    }

    if (e.target.closest('.sequence__ok-btn')) {
      const id = e.target.closest('.sequence__item').dataset.id;
      console.log('id', id)
      const sequenceEditWrapper = e.target.closest('.sequence__edit-wrapper');
      const input = sequenceEditWrapper.querySelector('.sequence__item-input');
      const newSequenceData = input.value.trim();

      const newBlock = createSequenceBlock(newSequenceData);
      sequenceEditWrapper.replaceWith(newBlock);

      const currentIndex = state.userSequenceList.findIndex(el => el.id === id);
      if (currentIndex === -1) return;
      state.userSequenceList[currentIndex].text = newSequenceData.toLowerCase();
      localStorage.setItem('userList', JSON.stringify(state.userSequenceList));

      state.isEditing = false;

      return;
    }

    if (e.target.closest('.sequence__play-btn')) {
      const currentId = e.target.closest('.sequence__item').dataset.id;
      const currentSequenceNotes = state.userSequenceList.find(el => el.id == currentId).text.split(' ');

      setPlaybackState(true);
      console.log(currentSequenceNotes)
      for (const note of currentSequenceNotes) {
        const musicPass = soundsArr.find(el => el.note === note.toLowerCase())?.path;
        console.log(musicPass)
        if (!musicPass) continue;

        const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')]
          .find(btn => btn.dataset.note.toLowerCase() === note);

        const currentSoundKey = currentSoundWrapper.querySelector('.sound__key');
        currentSoundKey.classList.add('active');

        await new Promise(resolve => {
          const audio = new Audio(`./assets/audio/${musicPass}.mp3`);
          audio.play();
          audio.addEventListener('ended', resolve);
        });

        currentSoundKey.classList.remove('active');
      }

      /*currentSequenceNotes.forEach((note, index) => {
      const musicPass = soundsArr.find(el => el.note === note.toLowerCase())?.path;

        setTimeout(() => {
          playSound(`./assets/audio/${musicPass}.mp3`);
          const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(btn => btn.dataset.note === note);
          const currentSoundKey = currentSoundWrapper.querySelector('.sound__key');
          activateButton(currentSoundKey);
        }, index * 500);
      });*/

      setPlaybackState(false);

      return;
    }
  });

  return sequenceItem;
}