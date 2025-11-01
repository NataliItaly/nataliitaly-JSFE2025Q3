document.addEventListener("DOMContentLoaded", function () {
  const container = document.createElement("div");
  document.body.append(container);
  container.classList.add('container');

  const soundsContainer = document.createElement("div");
  container.append(soundsContainer);
  soundsContainer.classList.add('sound');

  const soundsObj = [
    { key: 'A', note: 'do', sound: '1.do.mp3' },
    { key: 'S', note: 're', sound: '2.re.mp3' },
    { key: 'D', note: 'mi', sound: '3.mi.mp3' },
    { key: 'F', note: 'fa', sound: '4.fa.mp3' },
    { key: 'G', note: 'sol', sound: '5.sol.mp3' },
    { key: 'H', note: 'la', sound: '6.la.mp3' },
    { key: 'J', note: 'si', sound: '7.si.mp3' },
  ];

  soundsObj.forEach((soundData) => {
    const soundButton = document.createElement("button");
    soundButton.classList.add('sound__key')
    soundButton.innerHTML = `<span class="sound__note">${soundData.note}</span><span class="sound__char">${soundData.key}</span>`;
    soundsContainer.append(soundButton);

    soundButton.addEventListener("click", () => {
      playSound(soundData.sound);
      activateButton(soundButton);
    });


  });
});