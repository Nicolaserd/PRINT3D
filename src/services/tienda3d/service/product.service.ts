import type { Product } from '../types'
import { productsMock } from './products.mock'

const cloneProducts = (): Product[] => [...productsMock]

export const getCatalogProducts = (): Product[] => cloneProducts()

export const getFeaturedProducts = (): Product[] =>
  cloneProducts().filter((product) => product.featured)
