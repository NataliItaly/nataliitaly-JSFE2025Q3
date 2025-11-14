import createElement from './createElement.js';

const header = createElement('header', 'header', '');
const container = createElement('div', 'container', '');

const heading = createElement('h1', 'heading', 'pair-em-up')
const author = createElement('a', 'author', '', [{href: 'https://github.com/NataliItaly'}, {target: '_blank'}]);
const authorIcon = createElement('img', 'author__img', '', [{src: './assets/github.svg'}, {alt: 'GitHub Icon'}])
const authorName = createElement('span', 'author__name', 'NataliItaly');

author.append(authorIcon, authorName);
container.append(heading, author);
header.append(container);
document.body.append(header);
