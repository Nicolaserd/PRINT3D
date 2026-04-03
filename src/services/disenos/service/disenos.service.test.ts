import { getAllDesigns, getDesignCategories, searchAndFilterDesigns } from './disenos.service'

describe('disenos service', () => {
  it('retorna todos los disenos mock', () => {
    const designs = getAllDesigns()

    expect(designs).toHaveLength(10)
    expect(designs[0]).toMatchObject({
      id: 'dsn-001',
      category: 'hogar',
    })
  })

  it('retorna categorias unicas', () => {
    const categories = getDesignCategories()

    expect(categories).toEqual(['hogar', 'oficina', 'gaming', 'deco', 'educacion'])
  })

  it('filtra por categoria y busqueda', () => {
    const filtered = searchAndFilterDesigns('monitor', 'oficina')

    expect(filtered).toHaveLength(1)
    expect(filtered[0]?.id).toBe('dsn-004')
  })
})
