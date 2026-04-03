import { BenefitsSection } from '../components/BenefitsSection'
import { FinalCtaSection } from '../components/FinalCtaSection'
import { HeroSection } from '../components/HeroSection'
import { ProductCatalogSection } from '../components/ProductCatalogSection'
import { ScrollFrameSection } from '../components/ScrollFrameSection'
import { categories, homeSections, scrollFrameSequence } from '../service/home.config'
import { getCatalogProducts, getFeaturedProducts } from '../service/product.service'
import './TiendaHomePage.scss'

const catalogProducts = getCatalogProducts()
const featuredProducts = getFeaturedProducts()

export const TiendaHomePage = () => {
  return (
    <div className="tienda-home">
      <HeroSection section={homeSections.hero} />
      <BenefitsSection section={homeSections.benefits} categories={categories} />
      <ScrollFrameSection config={scrollFrameSequence} />
      <ProductCatalogSection
        section={homeSections.catalog}
        products={catalogProducts}
        featuredProducts={featuredProducts}
      />
      <FinalCtaSection section={homeSections.cta} />
    </div>
  )
}
