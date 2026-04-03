const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  currencyDisplay: 'code',
  maximumFractionDigits: 0,
})

export const formatCurrencyCOP = (amount: number): string => copFormatter.format(amount)

export const formatMaterialLabel = (material: string): string => `Material ${material}`
