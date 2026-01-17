import { getStorageData } from "./storage";

export interface HintStorage {
  isAllowed: boolean;
}

export function getAudioHintStorage(): HintStorage {
  const raw = localStorage.getItem('audioHint');
  return raw ? JSON.parse(raw) : { isAllowed: false };
}

export function isAudioAllowed(): boolean {
  return getAudioHintStorage().isAllowed;
}

export function setAudioAllowed(value: boolean): void {
  localStorage.setItem(
    'audioHint',
    JSON.stringify({ isAllowed: value })
  );
}

export function toggleAudioAllowed(): boolean {
  const newValue = !isAudioAllowed();
  setAudioAllowed(newValue);
  return newValue;
}

