import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

import { SectionTitle } from '../../../components/SectionTitle'
import { useCart } from '../../../app/cart/CartContext'
import type { DesignFilterCategory, DesignItem } from '../types'
import { DesignCard } from '../components/DesignCard'
import { DesignFilters } from '../components/DesignFilters'
import { getDesignCategories, searchAndFilterDesigns } from '../service/disenos.service'
import './DisenosPage.scss'

const categories = getDesignCategories()

export const DisenosPage = () => {
  const { addToCart } = useCart()
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<DesignFilterCategory>('all')

  const filteredDesigns = useMemo(
    () => searchAndFilterDesigns(query, selectedCategory),
    [query, selectedCategory],
  )

  const handleAddToCart = (item: DesignItem) => {
    const cartPayload = {
      designId: item.id,
      title: item.title,
      category: item.category,
      availableQty: item.availableQty,
      description: item.description,
      ...(typeof item.price === 'number' ? { price: item.price } : {}),
      ...(item.image ? { image: item.image } : {}),
    }

    addToCart(cartPayload)
  }

  return (
    <section className="disenos-page">
      <div className="disenos-page__inner">
        <SectionTitle
          eyebrow="Servicio de disenos"
          title="Disenos 3D por categoria"
          description="Explora piezas listas para fabricar bajo demanda. Puedes buscar por texto, filtrar por categoria y agregarlas al carrito para cotizacion."
        />

        <DesignFilters
          categories={categories}
          query={query}
          selectedCategory={selectedCategory}
          onQueryChange={setQuery}
          onCategoryChange={setSelectedCategory}
        />

        <p className="disenos-page__results">{filteredDesigns.length} disenos encontrados</p>

        {filteredDesigns.length === 0 ? (
          <div className="disenos-page__empty">
            <h3>No encontramos disenos con ese criterio</h3>
            <p>Ajusta la busqueda o cambia la categoria para ver mas resultados.</p>
          </div>
        ) : (
          <motion.div
            className="disenos-page__grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {filteredDesigns.map((item) => (
              <DesignCard key={item.id} item={item} onAddToCart={handleAddToCart} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
