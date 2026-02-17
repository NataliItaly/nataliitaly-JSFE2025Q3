import createElement from "./createElement.js";

export default function createGamesListBtn() {
  const btn = createElement('button', 'games__btn', '', [{id: 'open-games-list'}, {'area-label': 'Open Games List'}]);
  btn.addEventListener('click', function() {
    document.querySelector('.games').classList.toggle('games--open');
  });

  return btn;
}