import type { Car } from "../components/car";

let cars: Car[] = [];

export function setCarsState(data: Car[]) {
  cars = data;
}

export function getCarsState() {
  return cars;
}

export function addCarToState(car: Car) {
  cars.push(car);
}

export function getCarById(id: number) {
  return cars.find(car => car.id === id);
}

export function updateCarsState(id: number, updates: Partial<Car>) {
  const exists = cars.some(car => id === car.id);
  console.log(cars, cars.forEach(car => typeof car.id))
  if (!exists) {
    console.warn(`Car with id ${id} not found`);
    return;
  }

  cars = cars.map(car =>
    car.id === id ? { ...car, ...updates } : car
  );
}

export function deleteCarFromState(id: number) {
  const exist = cars.some(car => car.id === id);
  if (!exist) {
    console.warn(`Car with id ${id} not found`);
    return;
  }
  cars = cars.filter(car => car.id !== id);
}

