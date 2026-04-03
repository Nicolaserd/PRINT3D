import type { PropsWithChildren } from 'react'

import { CartProvider } from './cart/CartContext'

export const AppProviders = ({ children }: PropsWithChildren) => {
  return <CartProvider>{children}</CartProvider>
}
