import { createContext, useContext, useState } from 'react'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [settings, setSettings] = useState({
    exchangeRate: 2500,
    marginPercentage: 20,
    shippingFee: 3000,
    depositPercentage: 50,
    whatsapp: import.meta.env.VITE_STORE_WHATSAPP || '',
  })

  return <StoreContext.Provider value={{ settings, setSettings }}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
