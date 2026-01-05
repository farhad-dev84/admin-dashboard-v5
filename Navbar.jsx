import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">Admin Panel</span>
      <div>
        <Link className="btn btn-outline-light me-2" to="/">Dashboard</Link>
        <Link className="btn btn-outline-light" to="/services">Services</Link>
      </div>
    </nav>
  )
}
