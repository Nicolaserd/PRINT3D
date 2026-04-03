import { Link } from 'react-router-dom'

import './NotFoundPage.scss'

export const NotFoundPage = () => {
  return (
    <section className="not-found">
      <div className="not-found__inner">
        <p className="not-found__code">404</p>
        <h1>Pagina no encontrada</h1>
        <p>La ruta que buscabas no existe o fue movida.</p>
        <Link to="/">Volver al inicio</Link>
      </div>
    </section>
  )
}
