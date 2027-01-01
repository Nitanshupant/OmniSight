import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-line text-sm text-muted">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">OmniSight</p>
          <p>Where blind spots become insight.</p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-semibold text-white">Explore</p>
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/about">About us</Link>
        </div>
        <div>
          <p className="font-semibold text-white">Responsible use</p>
          <p>Assess only domains you own or are authorised to test.</p>
        </div>
      </div>
      <p className="border-t border-line px-4 py-4 text-center">© 2026 OmniSight · Student project</p>
    </footer>
  )
}
