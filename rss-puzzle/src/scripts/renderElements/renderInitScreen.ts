import { createElement } from '../utils/createElement';

export function renderInitScreen() {
  const initEl = createElement({
    tag: 'section',
    className: 'init',
    id: 'init-screen',
  });

  return initEl;
}
