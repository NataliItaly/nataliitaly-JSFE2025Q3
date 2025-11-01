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
    { key: 'A', note: 'do', sound: '1.do' },
    { key: 'S', note: 're', sound: '2.re' },
    { key: 'D', note: 'mi', sound: '3.mi' },
    { key: 'F', note: 'fa', sound: '4.fa' },
    { key: 'G', note: 'sol', sound: '5.sol' },
    { key: 'H', note: 'la', sound: '6.la' },
    { key: 'J', note: 'si', sound: '7.si' },
  ];

  soundsObj.forEach((soundData) => {
    const soundButton = document.createElement("button");
    soundButton.classList.add('sound__key')
    soundButton.innerHTML = `<span class="sound__note">${soundData.note}</span><span class="sound__char">${soundData.key}</span>`;
    soundsContainer.append(soundButton);

    soundButton.addEventListener("click", () => {
      playSound(`./assets/audio/${soundData.sound}.mp3`);
      activateButton(soundButton);
    });


  });
});