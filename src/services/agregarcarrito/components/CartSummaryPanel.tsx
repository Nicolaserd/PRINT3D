import { Link } from 'react-router-dom'

import { formatCurrencyCOP } from '../../../shared/utils/format'
import './CartSummaryPanel.scss'

type CartSummaryPanelProps = {
  totalItems: number
  totalAmount: number
  onClear: () => void
}

export const CartSummaryPanel = ({ totalItems, totalAmount, onClear }: CartSummaryPanelProps) => {
  return (
    <aside className="cart-summary-panel">
      <h2>Resumen</h2>
      <p className="cart-summary-panel__line">
        <span>Items totales</span>
        <strong>{totalItems}</strong>
      </p>
      <p className="cart-summary-panel__line">
        <span>Total estimado</span>
        <strong>{formatCurrencyCOP(totalAmount)}</strong>
      </p>

      <div className="cart-summary-panel__actions">
        <Link className="cart-summary-panel__primary" to="/contacto">
          Ir a cotizacion
        </Link>
        <button className="cart-summary-panel__ghost" type="button" onClick={onClear}>
          Vaciar carrito
        </button>
      </div>
    </aside>
  )
}
