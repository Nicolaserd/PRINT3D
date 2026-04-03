import type { DesignCategory } from '../../disenos/types'

export interface CartItem {
  designId: string
  title: string
  category: DesignCategory
  qty: number
  price?: number
  availableQty: number
  description: string
  image?: string
}

export interface CartSummary {
  totalItems: number
  totalLines: number
  totalAmount: number
}
