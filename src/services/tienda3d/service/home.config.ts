import type { Category, HomeSectionConfig, ScrollFrameSequenceConfig } from '../types'

export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Hogar funcional',
    slug: 'hogar',
    description: 'Organizadores, ganchos y soportes para espacios pequeños.',
  },
  {
    id: 'cat-2',
    name: 'Oficina creativa',
    slug: 'oficina',
    description: 'Accesorios de escritorio impresos a medida para tu flujo diario.',
  },
  {
    id: 'cat-3',
    name: 'Gaming y coleccion',
    slug: 'gaming',
    description: 'Bases para controles, piezas geek y miniaturas con detalle fino.',
  },
  {
    id: 'cat-4',
    name: 'Decoracion',
    slug: 'deco',
    description: 'Lamparas, macetas y objetos de diseño para ambientar cualquier lugar.',
  },
]

export const homeSections: Record<HomeSectionConfig['id'], HomeSectionConfig> = {
  hero: {
    id: 'hero',
    eyebrow: 'Impresion 3D premium',
    title: 'Ideas digitales convertidas en objetos reales',
    description:
      'Disenamos y fabricamos articulos 3D para hogar y trabajo con acabado profesional, bajo pedido y envio nacional.',
    videoSrc: '/Assets/Pagina%20de%20incio/VideoHero/3D_printer_extruding_202603311359.mp4',
    posterSrc: '/Assets/Pagina%20de%20incio/animacionVideo/ezgif-frame-001.png',
  },
  benefits: {
    id: 'benefits',
    eyebrow: 'Categorias',
    title: 'Colecciones pensadas para uso diario',
    description:
      'Cada linea responde a un contexto real: optimizar espacio, mejorar ergonomia o sumar personalidad.',
  },
  catalog: {
    id: 'catalog',
    eyebrow: 'Catalogo',
    title: 'Piezas listas para personalizar',
    description:
      'Selecciona color, material y tamano. Puedes iniciar desde nuestros modelos base y ajustarlos a tu necesidad.',
  },
  cta: {
    id: 'cta',
    eyebrow: 'Personalizacion',
    title: 'Tienes una idea propia para imprimir?',
    description:
      'Comparte tu referencia y te enviamos propuesta de material, tiempos y costo en menos de 24 horas.',
  },
}

export const scrollFrameSequence: ScrollFrameSequenceConfig = {
  id: 'scroll-frames',
  basePath: '/Assets/Pagina%20de%20incio/animacionVideo',
  framePrefix: 'ezgif-frame-',
  frameCount: 120,
  framePad: 3,
  extension: 'png',
  scrollScreens: 2.8,
  eyebrow: 'Animacion por scroll',
  title: 'Desliza para recorrer la impresion frame a frame',
  description:
    'La secuencia avanza con tu scroll para mostrar en detalle el proceso visual de impresion.',
  narratives: [
    {
      id: 'nar-1',
      title: 'Diseno Parametrico',
      subtitle: 'Fase de preparacion',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Varius sed arcu ut volutpat.',
      start: 0.02,
      end: 0.24,
      position: 'top-left',
    },
    {
      id: 'nar-2',
      title: 'Control de Capas',
      subtitle: 'Precision por milimetro',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean ornare posuere sem vitae aliquet.',
      start: 0.25,
      end: 0.5,
      position: 'center-right',
    },
    {
      id: 'nar-3',
      title: 'Acabado Tecnico',
      subtitle: 'Consistencia visual',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse feugiat massa at facilisis feugiat.',
      start: 0.51,
      end: 0.75,
      position: 'bottom-left',
    },
    {
      id: 'nar-4',
      title: 'Entrega de Prototipo',
      subtitle: 'Resultado final',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vitae tellus nec justo fermentum posuere.',
      start: 0.76,
      end: 0.98,
      position: 'top-right',
    },
  ],
}
