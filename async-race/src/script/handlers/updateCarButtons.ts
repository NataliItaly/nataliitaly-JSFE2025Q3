export function updateCarButtons(isStartDisabled: boolean, isStopDisabled: boolean) {
  const carStopBtn = document.getElementById('car-stop-btn') as HTMLButtonElement | null;
    if (carStopBtn) carStopBtn.disabled = isStopDisabled;

    const carStartBtn = document.getElementById('car-start-btn') as HTMLButtonElement;
    if (carStartBtn) carStartBtn.disabled = isStartDisabled;
}