export function updateRaceButtons(isRaceDisabled: boolean, isResetDisabled: boolean) {
  const carResetBtn = document.getElementById('race-btn') as HTMLButtonElement | null;
    if (carResetBtn) carResetBtn.disabled = isResetDisabled;

    const carRaceBtn = document.getElementById('reset-btn') as HTMLButtonElement;
    if (carRaceBtn) carRaceBtn.disabled = isRaceDisabled;
}