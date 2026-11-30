import { MotionConfig } from 'framer-motion'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Footer from './Footer'
import Navbar from './Navbar'

/*
 * Page transitions use the View Transitions API (enabled on every Link — see
 * components/common/Link.jsx). The browser dissolves the new page in over a
 * snapshot of the old one, so no blank frame ever shows. Styling lives in
 * index.css under "Page transitions".
 */
export default function Layout() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <ToastContainer position="bottom-right" autoClose={3000} newestOnTop theme="light" />
      </div>
      {/* New pages start at the top; back/forward restores the previous position. */}
      <ScrollRestoration />
    </MotionConfig>
  )
}
