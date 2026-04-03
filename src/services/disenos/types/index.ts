export type DesignCategory = 'hogar' | 'oficina' | 'gaming' | 'deco' | 'educacion'

export type DesignFilterCategory = DesignCategory | 'all'

export interface DesignItem {
  id: string
  category: DesignCategory
  availableQty: number
  title: string
  description: string
  price?: number
  image?: string
}
