import { render, screen } from '@testing-library/react'

import { getCatalogProducts } from '../service/product.service'
import { TiendaHomePage } from './TiendaHomePage'

describe('TiendaHomePage', () => {
  it('renderiza hero, catalogo y cta sin errores', () => {
    render(<TiendaHomePage />)

    expect(
      screen.getByRole('heading', {
        name: /Ideas digitales convertidas en objetos reales/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Ver catalogo/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Solicitar cotizacion/i })).toBeInTheDocument()
  })

  it('muestra la cantidad esperada de productos y formato de precio', () => {
    const products = getCatalogProducts()
    render(<TiendaHomePage />)

    expect(screen.getAllByTestId('product-card')).toHaveLength(products.length)
    expect(screen.getAllByText(/COP/i)).toHaveLength(products.length)
  })
})
