export function formatUzPhone(value: string): string {
  const numbers = value.replace(/\D/g, "").slice(0, 9);
  if (numbers.length <= 2) return numbers;
  if (numbers.length <= 5) {
    return `${numbers.slice(0, 2)} ${numbers.slice(2)}`;
  }
  if (numbers.length <= 7) {
    return `${numbers.slice(0, 2)} ${numbers.slice(2, 5)} ${numbers.slice(5)}`;
  }
  return `${numbers.slice(0, 2)} ${numbers.slice(2, 5)} ${numbers.slice(
    5,
    7
  )} ${numbers.slice(7)}`;
}
