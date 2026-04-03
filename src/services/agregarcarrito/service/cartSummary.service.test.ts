import { getCartSummary } from './cartSummary.service'

describe('cart summary service', () => {
  it('calcula total de lineas, items y monto', () => {
    const summary = getCartSummary([
      {
        designId: 'dsn-001',
        title: 'Organizador',
        category: 'hogar',
        qty: 2,
        price: 58000,
        availableQty: 5,
        description: 'Desc',
      },
      {
        designId: 'dsn-002',
        title: 'Soporte',
        category: 'oficina',
        qty: 1,
        availableQty: 4,
        description: 'Desc 2',
      },
    ])

    expect(summary).toEqual({
      totalItems: 3,
      totalLines: 2,
      totalAmount: 116000,
    })
  })
})
