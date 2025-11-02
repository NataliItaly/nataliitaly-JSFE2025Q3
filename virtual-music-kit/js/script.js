const pressedKeys = new Set();
const registeredSounds = ['a', 's', 'd', 'f', 'g', 'h', 'j'];
let isKeyChange = false;
let isPopupOpen = false;

function playSound(soundFile) {
  const audio = new Audio(soundFile);
  audio.play();
}

function activateButton(button) {
  button.classList.add("active");
  setTimeout(() => button.classList.remove("active"), 500);
}

document.addEventListener("DOMContentLoaded", function () {
  const container = document.createElement("div");
  document.body.append(container);
  container.classList.add('container');

  const soundsContainer = document.createElement("div");
  container.append(soundsContainer);
  soundsContainer.classList.add('sound');

  const soundsArr = [
    { key: 'a', note: 'do', path: '1.do' },
    { key: 's', note: 're', path: '2.re' },
    { key: 'd', note: 'mi', path: '3.mi' },
    { key: 'f', note: 'fa', path: '4.fa' },
    { key: 'g', note: 'sol', path: '5.sol' },
    { key: 'h', note: 'la', path: '6.la' },
    { key: 'j', note: 'si', path: '7.si' },
  ];

  soundsArr.forEach((soundData) => {
    const soundWrapper = document.createElement('div');
    soundWrapper.classList.add('sound__wrapper');
    soundWrapper.dataset.note = soundData.note;

    const soundButton = document.createElement("button");
    soundButton.classList.add('sound__key');
    soundButton.innerHTML = `<span class="sound__note">${soundData.note}</span><span class="sound__char">${soundData.key}</span>`;

    const soundEditBtn = document.createElement('button');
    soundEditBtn.classList.add('sound__edit-btn');
    soundEditBtn.innerHTML = `Edit <br> <span class="sound__note--sm">${soundData.note}</span>`

    soundWrapper.append(soundButton);
    soundWrapper.append(soundEditBtn);
    soundsContainer.append(soundWrapper);

    soundWrapper.addEventListener("click", (e) => {
      console.log(e.currentTarget)
      if (e.target.closest('.sound__key')) {
        playSound(`./assets/audio/${soundData.path}.mp3`);
        activateButton(soundButton);
      }
      else if (e.target.closest('.sound__edit-btn')) {
        isPopupOpen = true;
        const popup = document.createElement('div');
        popup.classList.add('popup');
        const popupForm = document.createElement('form');
        popupForm.classList.add('popup__form');
        const popupText = document.createElement('p');
        popupText.classList.add('popup__text');
        popupText.textContent = `Enter keyboard name to produce ${soundData.note} sound`;
        const popupInput = document.createElement('input');
        popupInput.type = 'text';
        popupInput.required = true;
        popupInput.classList.add('popup__input');
        const popupComment = document.createElement('p');
        popupComment.classList.add('popup__comment');
        const popupBtn = document.createElement('button');
        popupBtn.classList.add('popup__btn');
        popupBtn.type = 'submit';
        popupBtn.textContent = 'Done';

        popupForm.append(popupText, popupInput, popupComment, popupBtn);
        popup.append(popupForm);
        document.body.append(popup);

        popupInput.addEventListener('input', function(e) {
          const inputValue = e.target.value;
          console.log(inputValue)
          if (soundsArr.some(el => el.key === inputValue)) {
            popupComment.textContent = 'This key is already taken. Choose another key';
          }
          else {
            popupComment.textContent = '';
          }
        });

        popupForm.addEventListener('submit', function(e) {
          e.preventDefault();
          const inputValue = popupInput.value;
          console.log(inputValue)
          console.log(soundsArr.find(el => el.key === inputValue))
          if (!inputValue) return;
          if (!soundsArr.some(el => el.key === inputValue)) {
            isKeyChange = true;
            soundData.key = inputValue;
            popup.remove();
            const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(wrapper => wrapper.dataset.note === soundData.note);
            console.log(currentSoundWrapper)
            currentSoundWrapper.dataset.key = inputValue;
            currentSoundWrapper.querySelector('.sound__char').textContent = inputValue;
          }
        });
      }
    });
  });

  window.addEventListener('keydown', function(e) {
    if (isPopupOpen) return;
    const key = e.key;
    if (pressedKeys.has(key)) return;

    const currentSoundObj= soundsArr.find(el => el.key === key);
    if (!currentSoundObj) return;
    else {
      const musicPass = currentSoundObj.path;
      console.log(musicPass)
      pressedKeys.add(key);
      const currentSoundWrapper = [...document.querySelectorAll('.sound__wrapper')].find(btn => btn.dataset.note === currentSoundObj.note);
      console.log(currentSoundObj)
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
});
