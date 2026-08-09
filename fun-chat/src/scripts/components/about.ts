import { createElement } from "../utils/createElements";

export function about() {
  const aboutEl = createElement({tag: 'div', className: 'about', id: 'about'});
  const aboutContent = createElement({tag: 'div', className: 'about__content', id: 'about-content'});
  const title = createElement({tag: 'h1', className: 'about__title', id: 'about-title', text: 'Fun Chat'});
  const aboutText = createElement({tag: 'div', className: 'about__text', text: 'This application is created to demonstrate the Fun Chat assignment in the RSSchool JS/FE 2025-Q3 course.'});
  const aboutTools = createElement({tag: 'div', className: 'about__text', text: 'Tools: Typescript, Vite, Websockets, mock server'});
  const aboutBtn = createElement({tag: 'button', className: 'about__btn', id: 'about-btn', text: 'Back', attributes: {type: 'button'}});

  aboutBtn.addEventListener('click', function() {
    aboutEl.classList.remove('about_visible');
  });

  aboutContent.append(title, aboutText, aboutTools, aboutBtn);
  aboutEl.append(aboutContent);
  return aboutEl;
}