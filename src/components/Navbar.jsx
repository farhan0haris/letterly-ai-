import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, FileText } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="letterly-mark" aria-hidden="true">L<span>✦</span></span>
          <span>letterly<span className="brand-period">.</span></span>
        </Link>

        <div className={`navbar-links ${isOpen ? 'open' : ''}`}>
          <NavLink to="/" className="nav-link" onClick={closeMenu} end>Home</NavLink>
          <NavLink to="/workspace" className="nav-link" onClick={closeMenu}>Workspace</NavLink>
          <NavLink to="/dashboard" className="nav-link" onClick={closeMenu}>Tracker</NavLink>
          <NavLink to="/history" className="nav-link" onClick={closeMenu}>History</NavLink>
          <NavLink to="/about" className="nav-link" onClick={closeMenu}>About</NavLink>
          <NavLink to="/settings" className="nav-link" onClick={closeMenu}>Settings</NavLink>
        </div>

        <div className="navbar-actions">
          <ThemeToggle />
          <Link to="/workspace" className="btn btn-primary navbar-cta" onClick={closeMenu}>
            New application
          </Link>
          <button
            className="mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
