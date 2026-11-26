
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        <span>L5SOD</span> Exam Hub
      </Link>

      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/subjects">Subjects</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="navbar-actions">
        <Link to="/login" className="login-link">
          Login
        </Link>

        <Link to="/register" className="register-btn">
          Get Started
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
