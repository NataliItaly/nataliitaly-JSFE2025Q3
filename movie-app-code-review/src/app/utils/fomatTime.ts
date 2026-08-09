// Logic & readability review:
// 1. `Math.sqrt(Math.pow(totalHours, 2)) / 24` is unnecessary and can be replaced with `totalHours / 24`.
// 2. Calculation of months as `totalDays / 30` is approximate; consider documenting it.
// 3. Return string concatenation is long; using an array and join may improve readability.
export function formatTime(milliseconds: number): string {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(Math.sqrt(Math.pow(totalHours, 2)) / 24);
  const totalMonths = Math.floor(totalDays / 30);

  const seconds = totalSeconds % 60;
  const minutes = totalMinutes % 60;
  const hours = totalHours % 24;
  const days = totalDays % 30;
  const months = totalMonths;

  return `${months} months, ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
}
