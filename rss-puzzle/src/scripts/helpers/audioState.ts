let audioAllowed = false;

export function isAudioAllowed(): boolean {
  return audioAllowed;
}

export function setAudioAllowed(value: boolean): void {
  audioAllowed = value;
}

export function toggleAudioAllowed(): boolean {
  audioAllowed = !audioAllowed;
  return audioAllowed;
}