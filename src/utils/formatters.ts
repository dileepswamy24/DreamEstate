/**
 * Formats an INR property valuation using standard Indian currency units:
 * - >= ₹1,00,00,000 (1 Crore): "₹1.18 Cr"
 * - <  ₹1,00,00,000:           "₹84.50 Lakhs"
 */
export function formatIndianCurrency(amountInRupees: number): string {
  const safeAmount = Math.max(0, amountInRupees);
  const CRORE = 10_000_000;
  const LAKH = 100_000;

  if (safeAmount >= CRORE) {
    const crores = safeAmount / CRORE;
    return `₹${crores.toFixed(2)} Cr`;
  }

  const lakhs = safeAmount / LAKH;
  return `₹${lakhs.toFixed(2)} Lakhs`;
}

/**
 * Formats a price in Lakhs for chart axes and tooltips.
 */
export function formatLakhsToIndianCurrency(lakhs: number): string {
  if (lakhs >= 100) {
    return `₹${(lakhs / 100).toFixed(2)} Cr`;
  }
  return `₹${lakhs.toFixed(1)} Lakhs`;
}

/**
 * Formats a per-square-foot integer rate using Indian number grouping (e.g. ₹11,500).
 */
export function formatRupeesPerSqFt(rate: number): string {
  return `₹${Math.round(rate).toLocaleString('en-IN')}`;
}

/**
 * Formats a signed per-square-foot rupee delta (e.g. "+₹420" or "-₹310").
 */
export function formatSignedRateDelta(delta: number): string {
  const rounded = Math.round(delta);
  if (rounded === 0) return '₹0';
  const sign = rounded > 0 ? '+' : '-';
  return `${sign}₹${Math.abs(rounded).toLocaleString('en-IN')}`;
}

/**
 * Formats a signed percentage value with one decimal place (e.g. "+4.2%", "-2.8%").
 */
export function formatSignedPercent(pct: number): string {
  if (Math.abs(pct) < 0.05) return '0.0%';
  const sign = pct > 0 ? '+' : '-';
  return `${sign}${Math.abs(pct).toFixed(1)}%`;
}

/**
 * Formats an area value with Indian grouping (e.g. 1,200).
 */
export function formatArea(sqFt: number): string {
  return Math.round(sqFt).toLocaleString('en-IN');
}
