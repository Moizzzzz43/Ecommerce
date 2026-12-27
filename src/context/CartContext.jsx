import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  const addToCart = product =>
    setCart(prev =>
      prev.find(item => item.id === product.id)
        ? prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
        : [...prev, { ...product, qty: 1 }]
    )

  const changeQty = (id, step) =>
    setCart(prev =>
      prev
        .map(item => item.id === id ? { ...item, qty: item.qty + step } : item)
        .filter(item => item.qty > 0)
    )

  const removeItem = id => setCart(prev => prev.filter(item => item.id !== id))
  const clearCart = () => setCart([])
  const count = cart.reduce((sum, { qty }) => sum + qty, 0)
  const total = cart.reduce((sum, { price, qty }) => sum + price * qty, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, changeQty, removeItem, clearCart, count, total }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
