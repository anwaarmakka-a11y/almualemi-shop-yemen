export const PHONE_PATTERN = /^(?:\+967|00967)?7[0137]\d{7}$/

export function normalizeYemeniPhone(value = '') {
  return String(value).replace(/[\s()-]/g, '')
}

export function isValidYemeniPhone(value) {
  return PHONE_PATTERN.test(normalizeYemeniPhone(value))
}

export function formatYER(amount) {
  return `${new Intl.NumberFormat('ar-YE', { maximumFractionDigits: 0 }).format(Number(amount) || 0)} ر.ي`
}

export function makeOrderId(now = Date.now(), random = Math.random()) {
  const suffix = Math.floor(random * 0x1000000).toString(16).padStart(6, '0').toUpperCase()
  return `AM-${now.toString().slice(-8)}-${suffix}`
}

export function createWhatsAppUrl(phone, order) {
  const normalizedPhone = String(phone || '').replace(/\D/g, '')
  if (!normalizedPhone) return null
  const lines = [
    `طلب جديد من ALMUALEMI SHOPPING: ${order.id}`,
    `الاسم: ${order.customer.name}`,
    `الهاتف: ${order.customer.phone}`,
    `المدينة: ${order.customer.governorate} - ${order.customer.city}`,
    `الإجمالي: ${formatYER(order.total)}`,
    'المنتجات:',
    ...order.items.map((item) => `- ${item.name} × ${item.quantity} (${formatYER(item.price * item.quantity)})`),
  ]
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(lines.join('\n'))}`
}

export function readSavedOrders(storage = globalThis.localStorage) {
  if (!storage) return []
  const orders = []
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index)
    if (!key?.startsWith('almualemi-order-')) continue
    try {
      const order = JSON.parse(storage.getItem(key))
      if (order?.id && order?.customer && Array.isArray(order.items)) orders.push(order)
    } catch {
      // Ignore malformed cached orders and keep the rest available.
    }
  }
  return orders.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
}
