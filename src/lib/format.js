// Format a numeric value per the calculator's format token.
//  integer  -> Math.round + thousands separators        e.g. 2,304
//  currency -> "$" + Math.round + thousands separators   e.g. $1,497,600
//  percent  -> 1 decimal when fractional, else whole + % e.g. 7.2%  /  40%
export function formatValue(value, format) {
  const v = Number.isFinite(value) ? value : 0
  switch (format) {
    case 'currency':
      return '$' + Math.round(v).toLocaleString('en-US')
    case 'percent':
      return (v % 1 === 0 ? v.toString() : v.toFixed(1)) + '%'
    case 'integer':
    default:
      return Math.round(v).toLocaleString('en-US')
  }
}
