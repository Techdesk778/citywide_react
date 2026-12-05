export const formatNaira = (value: number, withKobo = false): string =>
  '₦' +
  value.toLocaleString('en-NG', {
    minimumFractionDigits: withKobo ? 2 : 0,
    maximumFractionDigits: withKobo ? 2 : 0,
  });