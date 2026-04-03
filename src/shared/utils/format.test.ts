import { formatCurrencyCOP, formatMaterialLabel } from './format'

describe('format utils', () => {
  it('formatea precios en COP', () => {
    const value = formatCurrencyCOP(69000)

    expect(value).toContain('COP')
    expect(value).toMatch(/69/)
  })

  it('genera una etiqueta de material reutilizable', () => {
    expect(formatMaterialLabel('PETG')).toBe('Material PETG')
  })
})
