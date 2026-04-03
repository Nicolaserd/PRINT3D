import { formatCurrencyCOP } from '../../../shared/utils/format'
import type { CartItem } from '../types'
import './CartItemCard.scss'

type CartItemCardProps = {
  item: CartItem
  onIncrease: (designId: string) => void
  onDecrease: (designId: string) => void
  onRemove: (designId: string) => void
}

export const CartItemCard = ({ item, onIncrease, onDecrease, onRemove }: CartItemCardProps) => {
  return (
    <article className="cart-item-card">
      <div className="cart-item-card__media">
        {item.image ? <img src={item.image} alt={item.title} loading="lazy" /> : null}
      </div>

      <div className="cart-item-card__content">
        <p className="cart-item-card__category">{item.category}</p>
        <h3 className="cart-item-card__title">{item.title}</h3>
        <p className="cart-item-card__description">{item.description}</p>
        {typeof item.price === 'number' ? (
          <p className="cart-item-card__price">{formatCurrencyCOP(item.price)}</p>
        ) : null}
        <p className="cart-item-card__stock">Disponibles: {item.availableQty}</p>
      </div>

      <div className="cart-item-card__controls">
        <div className="cart-item-card__qty">
          <button type="button" onClick={() => onDecrease(item.designId)} aria-label="Disminuir">
            -
          </button>
          <span>{item.qty}</span>
          <button
            type="button"
            onClick={() => onIncrease(item.designId)}
            aria-label="Aumentar"
            disabled={item.qty >= item.availableQty}
          >
            +
          </button>
        </div>
        <button className="cart-item-card__remove" type="button" onClick={() => onRemove(item.designId)}>
          Quitar
        </button>
      </div>
    </article>
  )
}
