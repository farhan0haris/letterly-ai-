import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          Letterly AI
        </Link>

        <div className={`navbar-links ${isOpen ? 'open' : ''}`}>
          <NavLink to="/" className="nav-link" onClick={closeMenu} end>Home</NavLink>
          <a href="/#how-it-works" className="nav-link" onClick={closeMenu}>Features</a>
          <NavLink to="/about" className="nav-link" onClick={closeMenu}>About</NavLink>
        </div>

        <div className="navbar-actions">
          <ThemeToggle />
          <Link to="/workspace" className="btn btn-primary navbar-cta" onClick={closeMenu}>
            Get Started
          </Link>
          <button
            className="mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
