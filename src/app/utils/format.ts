/**
 * Formats a number or string to display with comma separators
 * @param value - The number or string to format
 * @returns Formatted string with commas (e.g., "12,034.9")
 * 
 * @example
 * formatNumber(12034.9) // "12,034.9"
 * formatNumber("12034.9") // "12,034.9"
 * formatNumber(1000) // "1,000"
 * formatNumber("1000.50") // "1,000.5"
 */
export function formatNumber(value: number | string): string {
  // Handle empty or invalid input
  if (value === null || value === undefined || value === '') {
    return '0';
  }

  // Convert to number if it's a string
  const num = typeof value === 'string' ? parseFloat(value) : value;
  
  // Handle NaN cases
  if (isNaN(num)) {
    return '0';
  }

  // Use Intl.NumberFormat for proper comma formatting
  // This will format with commas as thousand separators
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 20, // Allow up to 20 decimal places
  }).format(num);
}

/**
 * Formats a number or string as currency with comma separators
 * @param value - The number or string to format
 * @param currency - Currency code (default: 'IDR')
 * @returns Formatted currency string
 * 
 * @example
 * formatCurrency(12034.9) // "IDR 12,034.9"
 * formatCurrency(12034.9, 'USD') // "$12,034.90"
 */
export function formatCurrency(value: number | string, currency: string = 'IDR'): string {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(num)) {
    return currency === 'IDR' ? '0 IDR' : '$0.00';
  }

  if (currency === 'IDR') {
    // For IDR, just add prefix without currency symbol formatting
    return `${formatNumber(num)} IDR`;
  }

  // For other currencies, use proper currency formatting
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(num);
}