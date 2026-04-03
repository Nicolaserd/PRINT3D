export type ProductCategorySlug = 'hogar' | 'oficina' | 'gaming' | 'deco'

export interface Product {
  id: string
  name: string
  price: number
  material: string
  image: string
  category: ProductCategorySlug
  featured: boolean
}

export interface Category {
  id: string
  name: string
  slug: ProductCategorySlug
  description: string
}

export type HomeSectionId = 'hero' | 'benefits' | 'catalog' | 'cta'

export interface HomeSectionConfig {
  id: HomeSectionId
  eyebrow: string
  title: string
  description: string
  videoSrc?: string
  posterSrc?: string
}

export interface ScrollFrameSequenceConfig {
  id: 'scroll-frames'
  basePath: string
  framePrefix: string
  frameCount: number
  framePad: number
  extension: 'png' | 'jpg' | 'jpeg' | 'webp'
  scrollScreens: number
  eyebrow: string
  title: string
  description: string
  narratives: ScrollFrameNarrative[]
}

export type ScrollNarrativePosition =
  | 'top-left'
  | 'top-right'
  | 'center-left'
  | 'center-right'
  | 'bottom-left'
  | 'bottom-right'

export interface ScrollFrameNarrative {
  id: string
  title: string
  subtitle: string
  body: string
  start: number
  end: number
  position: ScrollNarrativePosition
}
