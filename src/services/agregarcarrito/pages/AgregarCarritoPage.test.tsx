import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'

import { AppProviders } from '../../../app/providers'
import { appRoutes } from '../../../app/router'

const CART_STORAGE_KEY = 'web_moderna_cart_v1'

const renderCarritoPage = () => {
  const router = createMemoryRouter(appRoutes, { initialEntries: ['/carrito'] })

  return render(
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>,
  )
}

describe('AgregarCarritoPage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('muestra estado vacio cuando no hay items', async () => {
    renderCarritoPage()

    expect(
      await screen.findByRole('heading', {
        name: /Tu carrito esta vacio/i,
      }),
    ).toBeInTheDocument()
  })

  it('rehidrata desde localStorage y persiste cambios de cantidad', async () => {
    const user = userEvent.setup()

    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify([
        {
          designId: 'dsn-005',
          title: 'Base dual para headset y mando',
          category: 'gaming',
          qty: 2,
          price: 69000,
          availableQty: 11,
          description: 'Diseno angular con guia lateral para cable trenzado.',
        },
      ]),
    )

    const firstRender = renderCarritoPage()
    expect(await screen.findByText(/Base dual para headset y mando/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Aumentar/i }))
    expect(screen.getByLabelText(/objetos en carrito/i)).toHaveTextContent('3')

    firstRender.unmount()

    renderCarritoPage()
    expect(await screen.findByLabelText(/3 objetos en carrito/i)).toBeInTheDocument()
  })

  it('boton de cotizacion apunta al contacto global', async () => {
    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify([
        {
          designId: 'dsn-001',
          title: 'Organizador apilable para cocina',
          category: 'hogar',
          qty: 1,
          price: 58000,
          availableQty: 18,
          description: 'Sistema modular para especias y utensilios pequenos.',
        },
      ]),
    )

    renderCarritoPage()

    const quoteButton = await screen.findByRole('link', { name: /Ir a cotizacion/i })
    expect(quoteButton).toHaveAttribute('href', '/contacto')
  })
})
