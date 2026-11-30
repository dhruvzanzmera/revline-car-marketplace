import { Compass } from 'lucide-react'
import { Link } from '../components/common/Link'
import EmptyState from '../components/common/EmptyState'
import useSEO from '../hooks/useSEO'

export default function NotFound() {
  useSEO({ title: 'Page not found', noindex: true })
  return (
    <div className="container-page pt-32 pb-24">
      <EmptyState icon={Compass} title="Wrong turn — page not found" message="The page you’re looking for doesn’t exist or has moved.">
        <Link to="/" className="btn-primary">Back to home</Link>
        <Link to="/cars" className="btn-outline">Browse cars</Link>
      </EmptyState>
    </div>
  )
}
