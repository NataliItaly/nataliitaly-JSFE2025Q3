export function createTimeString(obj: Date) {
  const y = padZeros(obj.getFullYear());
  const m = padZeros(obj.getMonth());
  const day = padZeros(obj.getDate());
  const h = padZeros(obj.getHours());
  const min = padZeros(obj.getMinutes());

  return `${day}.${m}.${y} ${h}:${min}`;
}

export function padZeros(num: number) {
  return String(num).padStart(2, '0');
}