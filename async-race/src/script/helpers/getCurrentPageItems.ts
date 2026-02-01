import { getCurrentPage } from "../state/pageState";
import type { Car } from "../components/car";
import { getItemsPerPage } from "../state/pageState";

export function getCurrentPageItems<T>(arr: T[], getCurrentPage: () => number, getItemsPerPage: () => number): T[] {
  const currentPage = getCurrentPage();
  const itemsPerPage = getItemsPerPage();
  const currentCars = arr.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  return currentCars;
}