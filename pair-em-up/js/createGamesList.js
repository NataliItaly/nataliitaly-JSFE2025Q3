import setTimerString from "./setTimerString.js";
import createElement from "./createElement.js";
import { GAME } from "./variables.js";

export default function createSettings() {
  const games = createElement('div', 'games', '');

  const gamesSwitch = createElement('div', 'games__switch', '');
  const gamesSwitchToggle = createElement('input', 'games__switch-toggle', '', [{type: 'checkbox'}, {id: 'games-toggle'}]);
  const gamesSwitchLabel = createElement('label', 'games__switch-label', '', [{for: 'games-toggle'}])

  gamesSwitchToggle.addEventListener('change', function() {
    document.getElementById('won-games').classList.toggle('games__block--hidden');
    document.getElementById('all-games').classList.toggle('games__block--hidden');
  });

  gamesSwitch.append('ALL', gamesSwitchToggle, gamesSwitchLabel, 'WON');

  const allGamesList = createElement('div', 'games__block', '', [{id: 'all-games'}]);
  const allGames = JSON.parse(localStorage.getItem('gameHistory'));
  if (!allGames || allGames.length === 0) {
    allGamesList.append("You don't have games yet")
  }
  else {
    const gamesList = createElement('ul', 'games__list', '');
    allGames.forEach(game => {
      const gamesItem = createElement('li', 'games__item', setTimerString(game.time));
      const gameIcon = createElement('img', "games__icon", '', [{width: '15px'}]);
      gameIcon.src = game.win ? './assets/images/cup.svg' : './assets/images/lost.svg';
      gamesItem.append(gameIcon)
      gamesList.append(gamesItem);
    });
    allGamesList.append(gamesList);
  }

  const wonGamesList = createElement('div', 'games__block', '', [{id: 'won-games'}]);
  const wonGames = allGames?.filter(game => game.win);
  if (!wonGames || wonGames.length === 0) {
    wonGamesList.textContent = "You don't have winned games yet";
  }
  else {
    const gamesList = createElement('ul', 'games__list', '');
    const sortedList = wonGames.sort((a, b) => a.time - b.time);
    sortedList.forEach(game => {
      console.log()
      const gamesItem = createElement('li', 'games__item', setTimerString(game.time));
      const gameIcon = createElement('img', "games__icon", '', [{src: './assets/images/cup.svg'}, {width: '15px'}]);
      gamesItem.append(gameIcon);
      gamesList.append(gamesItem);
    });
    wonGamesList.append(gamesList);
  }

  games.append(gamesSwitch, allGamesList, wonGamesList);

  return games;
}