import type { Product } from '../types'
import { formatCurrencyCOP, formatMaterialLabel } from '../../../shared/utils/format'
import './ProductCard.scss'

type ProductCardProps = {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className="product-card" data-testid="product-card">
      <div className="product-card__media">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-card__meta">
          <span>{formatMaterialLabel(product.material)}</span>
          <strong>{formatCurrencyCOP(product.price)}</strong>
        </p>
      </div>
    </article>
  )
}
