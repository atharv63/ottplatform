import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Vicinema
        </Link>
        
        <div className="navbar-menu">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Home
          </NavLink>
          <NavLink 
            to="/movies" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Movies
          </NavLink>
          <NavLink 
            to="/tv-shows" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            TV Shows
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;