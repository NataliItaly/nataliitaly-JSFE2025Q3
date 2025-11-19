import createElement from "./createElement.js";
import { GAME } from "./variables.js";

export default function createHeader() {
  const header = createElement('header', 'header', '');
  const heading = createElement('h1', 'heading', 'pair-em-up')
  const author = createElement('a', 'author', '', [{href: 'https://github.com/NataliItaly'}, {target: '_blank'}]);
  const authorIcon = createElement('img', 'author__icon', '', [{src: './assets/images/github.svg'}, {alt: 'GitHub Icon'}])
  const authorName = createElement('span', 'author__name', 'NataliItaly');
  author.append(authorIcon, authorName);

  const result = createElement('div', 'result', '');
  const resultScore = createElement('div', 'result__score', '');
  const resultScoreText = createElement('span', 'result__score-text', 'Score');
  const resultCurrent = createElement('span', 'result__current', '0', [{id: 'score'}]);
  const resultTotal = createElement('span', 'result__total', '100');
  resultScore.append(resultScoreText, resultCurrent, '/', resultTotal);
  const resultSteps = createElement('div', 'result__steps', '');
  const resultStepsText = createElement('span', 'result__steps-text', 'Step');
  const resultStepsSpan = createElement('span', 'result__steps-span', GAME.moves, [{id: 'steps'}]);
  resultSteps.append(resultStepsText, resultStepsSpan);
  result.append(resultScore, resultSteps);

  header.append(author, heading, result);

  return header;
}