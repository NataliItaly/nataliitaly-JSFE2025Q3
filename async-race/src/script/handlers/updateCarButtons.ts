export function updateCarButtons(isStartDisabled: boolean, isStopDisabled: boolean, id: string) {
  const carStopBtn = document.getElementById(`car-stop-btn-${id}`) as HTMLButtonElement | null;
    if (carStopBtn) carStopBtn.disabled = isStopDisabled;

    const carStartBtn = document.getElementById(`car-start-btn-${id}`) as HTMLButtonElement;
    if (carStartBtn) carStartBtn.disabled = isStartDisabled;
}