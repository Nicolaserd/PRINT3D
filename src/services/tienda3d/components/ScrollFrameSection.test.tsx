import { render, screen } from '@testing-library/react'

import { scrollFrameSequence } from '../service/home.config'
import { ScrollFrameSection } from './ScrollFrameSection'

describe('ScrollFrameSection', () => {
  it('renderiza el primer frame de la secuencia', () => {
    render(<ScrollFrameSection config={scrollFrameSequence} />)

    const frameImage = screen.getByAltText(/Animacion de impresion 3D controlada por scroll/i)
    expect(frameImage).toHaveAttribute(
      'src',
      '/Assets/Pagina%20de%20incio/animacionVideo/ezgif-frame-001.png',
    )
  })
})
