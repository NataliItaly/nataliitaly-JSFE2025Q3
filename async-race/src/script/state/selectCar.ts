import type {Car} from "../components/car";

let selectCar: number | null;

export function setSelectCar(id: number) {
  selectCar = id;
}

export function getSelectCar() {
  return selectCar;
}