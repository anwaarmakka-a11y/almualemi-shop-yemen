import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  const addItem = (product, variant = {}) => {
    setItems((current) => {
      const key = `${product.id}-${variant.color || ''}-${variant.size || ''}`
      const found = current.find((item) => item.key === key)
      if (found) {
        return current.map((item) => item.key === key ? { ...item, quantity: item.quantity + 1 } : item)
      }
      return [...current, { key, product, variant, quantity: 1 }]
    })
  }

  const updateQuantity = (key, quantity) => {
    setItems((current) => quantity < 1
      ? current.filter((item) => item.key !== key)
      : current.map((item) => item.key === key ? { ...item, quantity } : item))
  }

  const removeItem = (key) => setItems((current) => current.filter((item) => item.key !== key))
  const clearCart = () => setItems([])
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.product.priceYER * item.quantity, 0)

  const value = useMemo(() => ({ items, addItem, updateQuantity, removeItem, clearCart, count, subtotal }), [items, subtotal, count])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
