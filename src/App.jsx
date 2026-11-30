import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { WishlistProvider } from './context/WishlistContext'
import About from './pages/About'
import CarDetails from './pages/CarDetails'
import Cars from './pages/Cars'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import SellCar from './pages/SellCar'
import Wishlist from './pages/Wishlist'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/cars', element: <Cars /> },
      { path: '/cars/:id', element: <CarDetails /> },
      { path: '/sell-car', element: <SellCar /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '/wishlist', element: <Wishlist /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return (
    <WishlistProvider>
      <RouterProvider router={router} />
    </WishlistProvider>
  )
}
