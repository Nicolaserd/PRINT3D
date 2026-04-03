import type { DesignCategory, DesignFilterCategory, DesignItem } from '../types'
import { disenosMock } from './disenos.mock'

const normalizeText = (value: string): string => value.trim().toLocaleLowerCase('es')

export const getAllDesigns = (): DesignItem[] => {
  return [...disenosMock]
}

export const getDesignCategories = (): DesignCategory[] => {
  const categories = new Set<DesignCategory>(disenosMock.map((item) => item.category))
  return [...categories]
}

export const searchAndFilterDesigns = (
  query: string,
  category: DesignFilterCategory = 'all',
): DesignItem[] => {
  const normalizedQuery = normalizeText(query)

  return disenosMock.filter((item) => {
    const categoryMatches = category === 'all' || item.category === category

    if (!categoryMatches) {
      return false
    }

    if (!normalizedQuery) {
      return true
    }

    const searchableContent = `${item.title} ${item.description} ${item.category}`
    return normalizeText(searchableContent).includes(normalizedQuery)
  })
}
