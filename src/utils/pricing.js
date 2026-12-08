export const formatYER = (value) => new Intl.NumberFormat('ar-YE', {
  maximumFractionDigits: 0,
}).format(value) + ' ر.ي'

export const formatUSD = (value) => new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
}).format(value)

export const calculateDeposit = (subtotal, percentage = 50) =>
  Math.round(subtotal * percentage / 100)

export const createOrderNumber = () => {
  const stamp = Date.now().toString().slice(-8)
  const random = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `AM-${stamp}-${random}`
}
