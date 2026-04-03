import type { DesignCategory, DesignFilterCategory } from '../types'
import './DesignFilters.scss'

type DesignFiltersProps = {
  categories: DesignCategory[]
  selectedCategory: DesignFilterCategory
  query: string
  onCategoryChange: (category: DesignFilterCategory) => void
  onQueryChange: (query: string) => void
}

const getCategoryLabel = (category: DesignFilterCategory): string => {
  if (category === 'all') {
    return 'Todo'
  }

  return category.charAt(0).toUpperCase() + category.slice(1)
}

export const DesignFilters = ({
  categories,
  selectedCategory,
  query,
  onCategoryChange,
  onQueryChange,
}: DesignFiltersProps) => {
  const filterOptions: DesignFilterCategory[] = ['all', ...categories]

  return (
    <div className="design-filters">
      <label className="design-filters__search">
        <span>Buscar diseño</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Ejemplo: organizador, lampara, monitor..."
        />
      </label>

      <div className="design-filters__chips" aria-label="Filtro por categorias">
        {filterOptions.map((category) => {
          const isActive = selectedCategory === category

          return (
            <button
              key={category}
              className={`design-filters__chip ${isActive ? 'design-filters__chip--active' : ''}`}
              type="button"
              onClick={() => onCategoryChange(category)}
            >
              {getCategoryLabel(category)}
            </button>
          )
        })}
      </div>
    </div>
  )
}
