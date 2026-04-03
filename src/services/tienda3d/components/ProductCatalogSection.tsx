import { motion } from 'framer-motion'

import { SectionTitle } from '../../../components/SectionTitle'
import type { HomeSectionConfig, Product } from '../types'
import { ProductCard } from './ProductCard'
import './ProductCatalogSection.scss'

type ProductCatalogSectionProps = {
  section: HomeSectionConfig
  products: Product[]
  featuredProducts: Product[]
}

export const ProductCatalogSection = ({
  section,
  products,
  featuredProducts,
}: ProductCatalogSectionProps) => {
  return (
    <motion.section
      className="catalog-section"
      id="catalogo"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="catalog-section__inner">
        <SectionTitle
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <ul className="catalog-section__featured">
          {featuredProducts.map((item) => (
            <li key={item.id}>
              <span>Destacado</span> {item.name}
            </li>
          ))}
        </ul>

        <div className="catalog-section__grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </motion.section>
  )
}
