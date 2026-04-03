import { createBrowserRouter, type RouteObject } from 'react-router-dom'

import { MainLayout } from '../layout/MainLayout'
import { NotFoundPage } from '../pages/NotFoundPage'
import { AgregarCarritoPage } from '../services/agregarcarrito/pages/AgregarCarritoPage'
import { ContactoPage } from '../services/disenopersonalizado/pages/ContactoPage'
import { DisenosPage } from '../services/disenos/pages/DisenosPage'
import { TiendaHomePage } from '../services/tienda3d/pages/TiendaHomePage'

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <TiendaHomePage />,
      },
      {
        path: 'disenos',
        element: <DisenosPage />,
      },
      {
        path: 'carrito',
        element: <AgregarCarritoPage />,
      },
      {
        path: 'contacto',
        element: <ContactoPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]

export const appRouter = createBrowserRouter(appRoutes)
