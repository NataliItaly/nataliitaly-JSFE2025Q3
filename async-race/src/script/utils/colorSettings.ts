export function getBrightness(color: string): number {
   let hex = color.replace('#', '');

  if (hex.length === 3) {
    hex = hex
      .split('')
      .map(ch => ch + ch)
      .join('');
  }

  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const brightness = 0.2126 * Number(r) + 0.7152 * Number(g) + 0.0722 * Number(b);
  return brightness;
}

export function isColorTooCloseToBackground(color: string, backgroundColor: string): boolean {
  const brightness = getBrightness(color);
  const backgroundBrightness = getBrightness(backgroundColor);
  console.log(brightness, backgroundBrightness)
  console.log(Math.abs(brightness - backgroundBrightness) < 0.2)
  return Math.abs(brightness - backgroundBrightness) < 25;
}



