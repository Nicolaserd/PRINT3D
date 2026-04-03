import { motion } from 'framer-motion'

import { formatCurrencyCOP } from '../../../shared/utils/format'
import type { DesignItem } from '../types'
import './DesignCard.scss'

type DesignCardProps = {
  item: DesignItem
  onAddToCart: (item: DesignItem) => void
}

export const DesignCard = ({ item, onAddToCart }: DesignCardProps) => {
  const categoryLabel = item.category.charAt(0).toUpperCase() + item.category.slice(1)
  const priceLabel = typeof item.price === 'number' ? formatCurrencyCOP(item.price) : null

  return (
    <motion.article
      className="design-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
    >
      <div className="design-card__media">
        {item.image ? <img src={item.image} alt={item.title} loading="lazy" /> : null}
      </div>
      <div className="design-card__body">
        <p className="design-card__category">{categoryLabel}</p>
        <h3 className="design-card__title">{item.title}</h3>
        <p className="design-card__description">{item.description}</p>
        <p className="design-card__stock">Disponibles: {item.availableQty}</p>
        {priceLabel ? <p className="design-card__price">{priceLabel}</p> : null}
      </div>
      <div className="design-card__actions">
        <button
          className="design-card__button design-card__button--primary"
          type="button"
          onClick={() => onAddToCart(item)}
        >
          Agregar al carrito
        </button>
        <a className="design-card__button design-card__button--ghost" href="/contacto">
          Ir a contacto
        </a>
      </div>
    </motion.article>
  )
}
