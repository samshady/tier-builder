export function getReadableTextColor(hexColor: string): '#11111b' | '#ffffff' {
  const hex = hexColor.replace('#', '');
  const fullHex =
    hex.length === 3
      ? hex
          .split('')
          .map((c) => c + c)
          .join('')
      : hex;

  if (!/^[0-9a-fA-F]{6}$/.test(fullHex)) {
    return '#11111b';
  }

  const r = parseInt(fullHex.slice(0, 2), 16) / 255;
  const g = parseInt(fullHex.slice(2, 4), 16) / 255;
  const b = parseInt(fullHex.slice(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;

  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  // Relative luminance of #11111b is ~0.005605
  const contrastDark = (luminance + 0.05) / (0.005605 + 0.05);
  const contrastLight = 1.05 / (luminance + 0.05);

  return contrastDark >= contrastLight ? '#11111b' : '#ffffff';
}
