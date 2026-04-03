import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

import { useCart } from '../../../app/cart/CartContext'
import { SectionTitle } from '../../../components/SectionTitle'
import { getCartSummary } from '../service/cartSummary.service'
import { CartItemCard } from '../components/CartItemCard'
import { CartSummaryPanel } from '../components/CartSummaryPanel'
import './AgregarCarritoPage.scss'

export const AgregarCarritoPage = () => {
  const { cartItems, removeFromCart, updateQty, clearCart } = useCart()

  const summary = useMemo(() => getCartSummary(cartItems), [cartItems])

  const handleIncrease = (designId: string) => {
    const lineItem = cartItems.find((item) => item.designId === designId)

    if (!lineItem) {
      return
    }

    updateQty(designId, lineItem.qty + 1)
  }

  const handleDecrease = (designId: string) => {
    const lineItem = cartItems.find((item) => item.designId === designId)

    if (!lineItem) {
      return
    }

    updateQty(designId, lineItem.qty - 1)
  }

  return (
    <section className="carrito-page">
      <div className="carrito-page__inner">
        <SectionTitle
          eyebrow="Servicio agregarcarrito"
          title="Tu carrito de disenos"
          description="Gestiona cantidades, revisa disponibilidad y continua el proceso hacia cotizacion."
        />

        {cartItems.length === 0 ? (
          <motion.div
            className="carrito-page__empty"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <h3>Tu carrito esta vacio</h3>
            <p>Agrega disenos desde la galeria para iniciar tu solicitud.</p>
            <Link to="/disenos">Ir a disenos</Link>
          </motion.div>
        ) : (
          <div className="carrito-page__content">
            <div className="carrito-page__list">
              {cartItems.map((item) => (
                <CartItemCard
                  key={item.designId}
                  item={item}
                  onIncrease={handleIncrease}
                  onDecrease={handleDecrease}
                  onRemove={removeFromCart}
                />
              ))}
            </div>

            <CartSummaryPanel
              totalItems={summary.totalItems}
              totalAmount={summary.totalAmount}
              onClear={clearCart}
            />
          </div>
        )}
      </div>
    </section>
  )
}
