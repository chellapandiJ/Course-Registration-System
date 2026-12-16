
import { Link } from 'react-router-dom'
import '../styles/Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="brand">
        <span>🎓</span> CourseHub
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="/#courses">Courses</a>
        <Link to="/register">Register</Link>
        <Link to="/admin-login" className="admin-btn">
          Admin Login
        </Link>
      </div>

    </nav>
  )
}

export default Navbar
