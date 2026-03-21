import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavBar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          NASA Explorer
        </Link>
        
        <button 
          className="menu-toggle"
          onClick={toggleMenu}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: '#00d4ff',
            fontSize: '24px',
            cursor: 'pointer'
          }}
        >
          ☰
        </button>

        <ul className={`navbar-nav ${isMenuOpen ? 'mobile-open' : ''}`}>
          <li>
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/search" 
              className={`nav-link ${isActive('/search') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Search
            </Link>
          </li>
          <li>
            <Link 
              to="/earth" 
              className={`nav-link ${isActive('/earth') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Earth 3D
            </Link>
          </li>
          <li>
            <Link 
              to="/solar-system" 
              className={`nav-link ${isActive('/solar-system') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Solar System
            </Link>
          </li>
        </ul>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .menu-toggle {
            display: block !important;
          }
          
          .navbar-nav {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(0, 0, 0, 0.95);
            backdrop-filter: blur(20px);
            flex-direction: column;
            padding: 20px;
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            border-top: 1px solid rgba(0, 212, 255, 0.3);
          }
          
          .navbar-nav.mobile-open {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
          }
          
          .navbar-content {
            position: relative;
          }
        }
      `}</style>
    </nav>
  );
};

export default NavBar;