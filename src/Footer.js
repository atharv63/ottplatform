import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-links">
          <Link to="/" className="footer-link">Home</Link>
          <Link to="/movies" className="footer-link">Movies</Link>
          <Link to="/tv-shows" className="footer-link">TV Shows</Link>
          <a 
            href="https://ghibliapi.vercel.app" 
            target="_blank" 
            rel="noreferrer" 
            className="footer-link"
          >
            API Source
          </a>
        </div>
        
        <div className="footer-social">
          <a 
            href="https://github.com/yourusername/ghibliflix" 
            target="_blank" 
            rel="noreferrer"
            className="social-link"
          >
            GitHub
          </a>
        </div>
        
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} GhibliFlix. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;