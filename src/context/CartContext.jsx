import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const loadCart = () => {
  try { return JSON.parse(localStorage.getItem('almualemi-cart') || '[]') } catch { return [] }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  useEffect(() => localStorage.setItem('almualemi-cart', JSON.stringify(items)), [items])
  const addItem = (product) => setItems((current) => {
    const existing = current.find((item) => item.id === product.id)
    return existing
      ? current.map((item) => item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item)
      : [...current, { ...product, quantity: 1 }]
  })
  const updateQuantity = (id, quantity) => setItems((current) => quantity < 1 ? current.filter((item) => item.id !== id) : current.map((item) => item.id === id ? { ...item, quantity: Math.min(quantity, item.stock) } : item))
  const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id))
  const clearCart = () => setItems([])
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const value = useMemo(() => ({ items, addItem, updateQuantity, removeItem, clearCart, count, total }), [items, count, total])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
