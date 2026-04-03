import { Outlet } from 'react-router-dom'

import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import './MainLayout.scss'

export const MainLayout = () => {
  return (
    <div className="main-layout">
      <SiteHeader />
      <main className="main-layout__content">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
