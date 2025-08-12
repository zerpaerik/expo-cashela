export function formatCurrency(amount: number, currency: string = 'USD', locale: string = 'en-US') {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export function formatNumber(n: number, locale: string = 'en-US') {
  try {
    return new Intl.NumberFormat(locale, { maximumFractionDigits: 4 }).format(n);
  } catch {
    return String(n);
  }
}
