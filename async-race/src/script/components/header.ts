import { createElement } from "../utils/createElement";

export function header() {
  const header = createElement({tag: 'header', className: 'header', id: 'header'});
  const headerGarageBtn = createElement({tag: 'button', className: 'header__btn', id: 'header-garage-btn', text: 'To Garage', attributes: {'type': 'button'}});
  headerGarageBtn.classList.add('header__btn_active');

  const headerWinnersBtn = createElement({tag: 'button', className: 'header__btn', id: 'header-winners-btn', text: 'To Winners', attributes: {'type': 'button'}});
  header.append(headerGarageBtn, headerWinnersBtn);

  header.addEventListener('click', function(e) {
    if (!(e.target instanceof HTMLButtonElement)) return;
    const garagePage = document.getElementById('garage') as HTMLElement | null;
    const winnersPage = document.getElementById('winners') as HTMLElement | null;
    if (!garagePage || !winnersPage) return;

    if (e.target.id === 'header-garage-btn') {
      headerGarageBtn.classList.add('header__btn_active');
      headerWinnersBtn.classList.remove('header__btn_active');
      garagePage.classList.add('garage_active');
      winnersPage.classList.remove('winners_active');
    }
    if (e.target.id === 'header-winners-btn') {
      headerGarageBtn.classList.remove('header__btn_active');
      headerWinnersBtn.classList.add('header__btn_active');
      garagePage.classList.remove('garage_active');
      winnersPage.classList.add('winners_active');
    }
  });

  return header;
}