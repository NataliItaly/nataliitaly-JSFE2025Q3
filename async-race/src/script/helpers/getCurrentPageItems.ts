import { getCurrentPage } from "../state/pageState";
import type { Car } from "../components/car";

export function getCurrentPageItems(arr: Car[]): Car[] {
  const currentPage = getCurrentPage();
  const itemsPerPage = 7;
  const currentCars = arr.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  return currentCars;
}