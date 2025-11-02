const pressedKeys = new Set();
const registeredSounds = ['a', 's', 'd', 'f', 'g', 'h', 'j'];

function playSound(soundFile) {
  const audio = new Audio(soundFile);
  audio.play();
}

function activateButton(button) {
  button.classList.add("active");
  setTimeout(() => button.classList.remove("active"), 200);
}

document.addEventListener("DOMContentLoaded", function () {
  const container = document.createElement("div");
  document.body.append(container);
  container.classList.add('container');

  const soundsContainer = document.createElement("div");
  container.append(soundsContainer);
  soundsContainer.classList.add('sound');

  const soundsObj = [
    { key: 'a', note: 'do', path: '1.do' },
    { key: 's', note: 're', path: '2.re' },
    { key: 'd', note: 'mi', path: '3.mi' },
    { key: 'f', note: 'fa', path: '4.fa' },
    { key: 'g', note: 'sol', path: '5.sol' },
    { key: 'h', note: 'la', path: '6.la' },
    { key: 'j', note: 'si', path: '7.si' },
  ];

  soundsObj.forEach((soundData) => {
    const soundWrapper = document.createElement('div');
    soundWrapper.classList.add('sound__wrapper');

    const soundButton = document.createElement("button");
    soundButton.classList.add('sound__key');
    soundButton.dataset.key = soundData.key;
    soundButton.innerHTML = `<span class="sound__note">${soundData.note}</span><span class="sound__char">${soundData.key}</span>`;

    const soundEditBtn = document.createElement('button');
    soundEditBtn.classList.add('sound__edit-btn');
    soundButton.dataset.key = soundData.key;
    soundEditBtn.innerHTML = `Edit <br> <span class="sound__note--sm">${soundData.note}</span>`

    soundWrapper.append(soundButton);
    soundWrapper.append(soundEditBtn);
    soundsContainer.append(soundWrapper);

    soundButton.addEventListener("click", () => {
      playSound(`./assets/audio/${soundData.path}.mp3`);
      activateButton(soundButton);
    });


  });

  window.addEventListener('keydown', function(e) {
    const key = e.key;
    if (pressedKeys.has(key)) return;
    pressedKeys.add(key);
    console.log(pressedKeys)
    const musicPass = soundsObj.find(el => el.key === key).path;
    if (!musicPass) return;
    const currentSoundKey = [...document.querySelectorAll('.sound__key')].find(btn => btn.dataset.key === key);
    if (!currentSoundKey) return;

    playSound(`./assets/audio/${musicPass}.mp3`);
    activateButton(currentSoundKey);
  });

  window.addEventListener('keyup', function(e) {
    const key = e.key;
    pressedKeys.delete(key);
  });
  //console.log(document.querySelectorAll('.sound__key'))
  //document.querySelectorAll('.sound__key').forEach(btn => console.log(btn.dataset.key))
});
