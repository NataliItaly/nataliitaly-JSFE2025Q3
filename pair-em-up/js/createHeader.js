import createElement from "./createElement.js";

export default function createHeader() {
  const header = createElement('header', 'header', '');
  const heading = createElement('h1', 'heading', 'pair-em-up')
  const author = createElement('a', 'author', '', [{href: 'https://github.com/NataliItaly'}, {target: '_blank'}]);
  const authorIcon = createElement('img', 'author__icon', '', [{src: './assets/images/github.svg'}, {alt: 'GitHub Icon'}])
  const authorName = createElement('span', 'author__name', 'NataliItaly');
  author.append(authorIcon, authorName);

  const settings = createElement('div', 'settings', '');
  const settingsIconBtn = createElement('button', 'settings__icon-btn', '');
  const settingsIcon = createElement('img', 'settings__icon', '', [{src: './assets/images/settings.svg'}, {alt: 'Open settings'}]);
  settingsIconBtn.append(settingsIcon);


  const result = createElement('div', 'result', 'Score');
  const resultCurrent = createElement('div', 'result__current', '0', [{id: 'score'}]);
  const resultTotal = createElement('div', 'result__total', '100');
  result.append(resultCurrent, '/', resultTotal);

  header.append(author, heading, result, settings, settingsIconBtn);

  return header;
}