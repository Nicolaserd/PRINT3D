import type { CartItem, CartSummary } from '../types'

export const getCartSummary = (cartItems: CartItem[]): CartSummary => {
  return cartItems.reduce<CartSummary>(
    (accumulator, item) => {
      accumulator.totalItems += item.qty
      accumulator.totalLines += 1

      if (typeof item.price === 'number') {
        accumulator.totalAmount += item.price * item.qty
      }

      return accumulator
    },
    {
      totalItems: 0,
      totalLines: 0,
      totalAmount: 0,
    },
  )
}
