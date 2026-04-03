import { NavLink } from 'react-router-dom'

import { useCart } from '../app/cart/CartContext'
import './SiteHeader.scss'

export const SiteHeader = () => {
  const { totalItems } = useCart()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink className="site-header__brand" to="/">
          <span className="site-header__logo" aria-hidden="true">
            <svg viewBox="0 0 32 32" role="img">
              <defs>
                <linearGradient id="bolt-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff9d58" />
                  <stop offset="100%" stopColor="#ff6d24" />
                </linearGradient>
              </defs>
              <path
                d="M18.6 2 8.8 15.1h6.2L12.4 30 23.2 16.8h-6.1L18.6 2Z"
                fill="url(#bolt-gradient)"
              />
            </svg>
          </span>
          <span>3D Print Solutions</span>
        </NavLink>
        <nav className="site-header__nav" aria-label="Navegacion principal">
          <a href="/#categorias">Categorias</a>
          <a href="/#catalogo">Catalogo</a>
          <NavLink to="/contacto">Contacto</NavLink>
          <NavLink to="/disenos">Disenos</NavLink>
          <NavLink className="site-header__cart-link" to="/carrito" aria-label="Ir al carrito">
            <span className="site-header__cart-icon">
              <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
                <path
                  d="M3 4h2.2l1.8 10.2a2 2 0 0 0 2 1.7h7.8a2 2 0 0 0 1.9-1.4l1.6-5.2H7.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="19" r="1.4" fill="currentColor" />
                <circle cx="17" cy="19" r="1.4" fill="currentColor" />
              </svg>
              <span className="site-header__cart-badge" aria-label={`${totalItems} objetos en carrito`}>
                {totalItems}
              </span>
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
