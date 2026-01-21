let pageCount: number = 1;

export function nextPageCount() {
  pageCount++;
}

export function prevPageCount() {
  pageCount--;
}

export function setPagecount(val: number) {
  pageCount = val;
}

export function getPageCount() {
  return pageCount;
}

