import { getSiteConfig } from '@/lib/config';

export function formatCurrency(amount: number): string {
  const { currency } = getSiteConfig();
  if (currency.code === 'INR') {
    if (amount >= 10000000) {
      const crores = (amount / 10000000).toFixed(2);
      return `${currency.symbol}${crores} Cr`;
    }
    if (amount >= 100000) {
      const lakhs = (amount / 100000).toFixed(1);
      return `${currency.symbol}${lakhs} L`;
    }
  }
  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currency.code,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatIndexNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}
