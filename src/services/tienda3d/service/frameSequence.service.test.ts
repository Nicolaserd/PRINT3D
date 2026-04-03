import { describe, expect, it } from 'vitest'

import type { ScrollFrameSequenceConfig } from '../types'
import {
  buildFrameSequenceUrls,
  clampValue,
  getFrameIndexFromProgress,
} from './frameSequence.service'

const mockConfig: ScrollFrameSequenceConfig = {
  id: 'scroll-frames',
  basePath: '/Assets/Pagina%20de%20incio/animacionVideo',
  framePrefix: 'ezgif-frame-',
  frameCount: 120,
  framePad: 3,
  extension: 'png',
  scrollScreens: 5,
  eyebrow: 'x',
  title: 'x',
  description: 'x',
  narratives: [
    {
      id: 'n1',
      title: 't',
      subtitle: 's',
      body: 'b',
      start: 0,
      end: 1,
      position: 'top-left',
    },
  ],
}

describe('frameSequence.service', () => {
  it('genera rutas de frames en secuencia', () => {
    const frames = buildFrameSequenceUrls(mockConfig)

    expect(frames).toHaveLength(120)
    expect(frames[0]).toBe('/Assets/Pagina%20de%20incio/animacionVideo/ezgif-frame-001.png')
    expect(frames[119]).toBe('/Assets/Pagina%20de%20incio/animacionVideo/ezgif-frame-120.png')
  })

  it('calcula frame por progreso de scroll', () => {
    expect(getFrameIndexFromProgress(0, 120)).toBe(0)
    expect(getFrameIndexFromProgress(0.5, 120)).toBe(60)
    expect(getFrameIndexFromProgress(1, 120)).toBe(119)
  })

  it('limita valores fuera de rango', () => {
    expect(clampValue(-2, 0, 1)).toBe(0)
    expect(clampValue(5, 0, 1)).toBe(1)
  })
})
