import type {Car} from "../components/car";

let selectCar: string | null;

export function setSelectCar(id: string) {
  selectCar = id;
}

export function getSelectCar() {
  return selectCar;
}