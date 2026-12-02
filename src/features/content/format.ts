export function formatPrice(value: number | undefined, currency: string | undefined): string {
  const symbol = currency && currency.trim() ? currency : "£";
  const amount = typeof value === "number" && Number.isFinite(value) ? value : 0;
  return `${symbol}${amount.toFixed(2)}`;
}

export function formatPence(pence: number, currency: string | undefined): string {
  return formatPrice(pence / 100, currency);
}

export function formatDateTime(value: string | undefined): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}
