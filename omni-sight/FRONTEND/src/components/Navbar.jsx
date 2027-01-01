import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/logo.png'

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/about', label: 'About us' },
]
const style = ({ isActive }) =>
  isActive ? 'text-accent underline underline-offset-8' : 'hover:underline underline-offset-8'

export default function Navbar() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold">
          <img src={logo} alt="" className="h-10 w-10 rounded-lg" />
          OmniSight
        </Link>
        <nav className="order-3 flex w-full justify-center gap-6 text-sm sm:order-2 sm:w-auto">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={style}>{link.label}</NavLink>
          ))}
        </nav>
        <NavLink to="/login" className={(s) => `order-2 text-sm sm:order-3 ${style(s)}`}>Log in</NavLink>
      </div>
    </header>
  )
}
