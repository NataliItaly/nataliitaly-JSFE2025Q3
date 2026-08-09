import { createElement } from "../utils/createElement";
import { getWinnersState } from "../state/winnersState";
import { winnersFooter } from "./winnersFooter";

export async function winnersPage() {
  const winners = createElement({tag: 'div', className: 'winners', id: 'winners'});
  const winnersTitle = createElement({tag: 'h1', className: 'winners__title', id: 'winners-title', text: 'Winners'});
  const winnersTitleSpan = createElement({tag: 'span', className: 'winners__title-span', id: 'winners-count', text: 'Winners'});
  winnersTitleSpan.textContent = `(${getWinnersState().length})`;
  winnersTitle.append(winnersTitleSpan);
  const winnerPage = createElement({tag: 'div', className: 'winners__page', id: 'winners-page'});

  const winnersTable = createElement({tag: 'table', className: 'winners__table', id: 'winners-table'});
  const winnersTh = createElement({tag: 'thead', className: 'winners__thead', id: 'winners-thead'});
  const winnersThRow = createElement({tag: 'tr', className: 'winners__thead-row', id: 'winners-thead-row'});
  const tHeaderData = ['#', 'Car', 'Name', 'Wins', 'Best-time'];
  tHeaderData.forEach(d => {
    const winnersCeil = createElement({tag: 'th', className: 'winners__th', id: d, text: d});
    winnersThRow.append(winnersCeil);
  });
  winnersTh.append(winnersThRow);

  const winnersBody = createElement({tag: 'tbody', className: 'winners__tbody', id: 'winners-tbody'});
  winnersTable.append(winnersTh, winnersBody);

  const winnersFooterEl = await winnersFooter();

  winners.append(winnersTitle, winnerPage, winnersTable, winnersFooterEl);

  return winners;
}