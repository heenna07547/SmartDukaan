import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 bg-emerald-700 px-6 py-4 text-white">
      <Link to="/" className="text-xl font-bold">SmartDukaan</Link>
      <div className="flex flex-wrap gap-4">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  )
}