import { carBrands } from "../constants/carBrands";

export function getRandomIntInclusive(min: number, max: number): number {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

export function getRandomColor(){
  let color = "#";
  for(let i=0;i<6;++i)
      color += (Math.floor( Math.random() * 16 ).toString(16) );
  return color;
}

export function getRandomBrand(): string {
  const randomBrandIndex = getRandomIntInclusive(0, carBrands.length - 1);
  const randomCarBrand = carBrands[randomBrandIndex].brand;
  const randomModelIndex = getRandomIntInclusive(0, carBrands[randomBrandIndex].models.length - 1);
  const randomCarModel = carBrands[randomBrandIndex].models[randomModelIndex];

  return `${randomCarBrand} ${randomCarModel}`;
}