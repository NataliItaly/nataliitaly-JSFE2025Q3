import { getStorageData } from "./storage";

export interface HintStorage {
  isAllowed: boolean;
}

export function getTextHintStorage (): HintStorage {
  const raw = localStorage.getItem('textHint');
  return raw ? JSON.parse(raw) : { isAllowed: false };
}

export function isHintAllowed(): boolean {
  return getTextHintStorage().isAllowed;
}

export function setHintAllowed(value: boolean): void {
  localStorage.setItem(
    'textHint',
    JSON.stringify({ isAllowed: value })
  );
}

export function toggleHintAllowed(): boolean {
  const newValue = !isHintAllowed();
  setHintAllowed(newValue);
  return newValue;
}

let hint = false;

export function isHint(): boolean {
  return hint;
}

export function setHint(value: boolean): void {
  hint = value;
}

export function toggleHint(): boolean {
  let newValue = !hint;
  setHint(newValue);
  return newValue;
}

