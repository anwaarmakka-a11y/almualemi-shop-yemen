import { describe, expect, it } from 'vitest'
import { createWhatsAppUrl, formatYER, isValidYemeniPhone, makeOrderId, normalizeYemeniPhone, readSavedOrders } from '../src/utils/store.js'

describe('Yemeni storefront helpers', () => {
  it('accepts supported Yemeni mobile formats and rejects invalid numbers', () => {
    expect(isValidYemeniPhone('771234567')).toBe(true)
    expect(isValidYemeniPhone('+967 771 234 567')).toBe(true)
    expect(isValidYemeniPhone('00967771234567')).toBe(true)
    expect(isValidYemeniPhone('77123456')).toBe(false)
    expect(isValidYemeniPhone('881234567')).toBe(false)
    expect(normalizeYemeniPhone(' +967 (771) 234-567 ')).toBe('+967771234567')
  })

  it('formats currency and creates order references', () => {
    expect(formatYER(2500)).toContain('ر.ي')
    expect(makeOrderId(12345678, 0.5)).toBe('AM-12345678-800000')
  })

  it('creates an encoded WhatsApp message only when a store number exists', () => {
    const order = { id: 'AM-1', total: 2500, customer: { name: 'عميل', phone: '771234567', governorate: 'صنعاء', city: 'صنعاء' }, items: [{ name: 'منتج', price: 2500, quantity: 1 }] }
    expect(createWhatsAppUrl('', order)).toBeNull()
    expect(createWhatsAppUrl('+967 771 000 000', order)).toContain('https://wa.me/967771000000?text=')
  })

  it('reads only valid locally saved orders', () => {
    const data = new Map([['almualemi-order-AM-1', JSON.stringify({ id: 'AM-1', customer: {}, items: [], createdAt: '2025-01-01' })], ['almualemi-order-bad', '{']])
    const storage = { get length() { return data.size }, key: (index) => [...data.keys()][index], getItem: (key) => data.get(key) }
    expect(readSavedOrders(storage)).toHaveLength(1)
  })
})
