import { Link } from 'react-router-dom'
import { FaSun, FaMoon } from 'react-icons/fa'

export default function Navbar({ dark, toggleDark, name }) {
  return (
    <nav className={`w-full py-4 shadow-sm ${dark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
      <div className="container flex items-center justify-between">
        <Link to="/" className="font-bold">{name.split(' ')[0]}</Link>
        <div className="flex gap-4 items-center">
          <Link to="/about">About</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
          <button onClick={toggleDark}>{dark ? <FaSun /> : <FaMoon />}</button>
        </div>
      </div>
    </nav>
  )
}