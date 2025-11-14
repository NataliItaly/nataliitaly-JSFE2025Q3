import createElement from './createElement.js';

const header = createElement('header', 'header', '');
const container = createElement('div', 'container', '');

const heading = createElement('h1', 'heading', 'pair-em-up')
const author = createElement('a', 'author', '', [{href: 'https://github.com/NataliItaly'}, {target: '_blank'}]);
const authorIcon = createElement('img', 'author__icon', '', [{src: './assets/github.svg'}, {alt: 'GitHub Icon'}])
const authorName = createElement('span', 'author__name', 'NataliItaly');

author.append(authorIcon, authorName);
container.append(heading, author);
header.append(container);

const toolbar = createElement('div', 'toolbar', '');
const toolbarMode = createElement('div', 'toolbar__mode', 'Mode');
const toolbarModeClassic = createElement('button', 'toolbar__mode-btn', 'Classic', [{id: 'classic-mode'}]);
const toolbarModeRandom = createElement('button', 'toolbar__mode-btn', 'Random', [{id: 'random-mode'}]);
const toolbarModeChaotic = createElement('button', 'toolbar__mode-btn', 'Chaotic', [{id: 'chaotic-mode'}]);
toolbarMode.append(toolbarModeClassic, toolbarModeRandom, toolbarModeChaotic);

toolbar.append(toolbarMode);

const result = createElement('div', 'result', 'Result');


document.body.append(header, toolbar, result);
