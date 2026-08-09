let currentPage = 1;
const WINNERS_PER_PAGE = 10;

export function increaseWinnersPageCount() {
  currentPage++;
}

export function decreaseWinnersPageCount() {
  currentPage--;
}

export function getWinnersCurrentPage() {
  return currentPage;
}

export function setWinnersCurrentPage(page: number) {
  currentPage = page;
}

export function getWinnersItemsPerPage() {
  return WINNERS_PER_PAGE;
}
