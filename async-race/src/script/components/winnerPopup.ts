import { createElement } from "../utils/createElement";
import trophyImg from '../../assets/images/trophy.svg';

export function winnerPopup(): HTMLElement {
  const popup = createElement({tag: 'div', className: 'winner', id: 'winner-popup'});
  const popupImg = createElement({tag: 'img', className: 'winner__img', });
  popupImg.src = trophyImg;

  const popupTitle = createElement({tag: 'h2', className: 'winner__title', text: 'Winner'});
  const popupName = createElement({tag: 'h3', className: 'winner__name', id: 'popup-name'});
  const popupId = createElement({tag: 'p', className: 'winner__id', id: 'popup-id'});

  popup.append(popupImg, popupTitle, popupName, popupId);
  return popup;
}