/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type PropsWithChildren } from 'react'

import type { CartItem } from '../../services/agregarcarrito/types'
import { getCartSummary } from '../../services/agregarcarrito/service/cartSummary.service'

const CART_STORAGE_KEY = 'web_moderna_cart_v1'

type AddCartItemInput = Omit<CartItem, 'qty'>

type CartContextValue = {
  cartItems: CartItem[]
  totalItems: number
  totalAmount: number
  addToCart: (item: AddCartItemInput) => void
  removeFromCart: (designId: string) => void
  updateQty: (designId: string, qty: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

const clampQty = (qty: number, maxQty: number): number => Math.min(Math.max(qty, 0), maxQty)

const readInitialCart = (): CartItem[] => {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const rawCart = window.localStorage.getItem(CART_STORAGE_KEY)

    if (!rawCart) {
      return []
    }

    const parsedCart = JSON.parse(rawCart) as CartItem[]
    return Array.isArray(parsedCart) ? parsedCart : []
  } catch {
    return []
  }
}

export const CartProvider = ({ children }: PropsWithChildren) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(readInitialCart)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = useCallback((item: AddCartItemInput) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((entry) => entry.designId === item.designId)

      if (!existingItem) {
        return [...prevItems, { ...item, qty: clampQty(1, item.availableQty) }]
      }

      return prevItems.map((entry) => {
        if (entry.designId !== item.designId) {
          return entry
        }

        const mergedAvailableQty = Math.max(entry.availableQty, item.availableQty)
        return {
          ...entry,
          ...item,
          availableQty: mergedAvailableQty,
          qty: clampQty(entry.qty + 1, mergedAvailableQty),
        }
      })
    })
  }, [])

  const removeFromCart = useCallback((designId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.designId !== designId))
  }, [])

  const updateQty = useCallback((designId: string, qty: number) => {
    setCartItems((prevItems) => {
      return prevItems
        .map((item) => {
          if (item.designId !== designId) {
            return item
          }

          const nextQty = clampQty(qty, item.availableQty)
          return { ...item, qty: nextQty }
        })
        .filter((item) => item.qty > 0)
    })
  }, [])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const summary = useMemo(() => getCartSummary(cartItems), [cartItems])
  const totalItems = summary.totalItems
  const totalAmount = summary.totalAmount

  const value = useMemo<CartContextValue>(
    () => ({
      cartItems,
      totalItems,
      totalAmount,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
    }),
    [addToCart, cartItems, clearCart, removeFromCart, totalAmount, totalItems, updateQty],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = (): CartContextValue => {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }

  return context
}
