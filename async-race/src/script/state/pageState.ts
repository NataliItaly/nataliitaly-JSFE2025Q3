let currentPage = 1;
const ITEMS_PER_PAGE = 7;

export function increasePageCount() {
  currentPage++;
}

export function decreasePageCount() {
  currentPage--;
}

export function getCurrentPage() {
  return currentPage;
}

export function setCurrentPage(page: number) {
  currentPage = page;
}

export function getItemsPerPage() {
  return ITEMS_PER_PAGE;
}
