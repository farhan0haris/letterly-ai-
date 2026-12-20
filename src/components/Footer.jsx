import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <span className="footer-logo">Letterly AI</span>
            <p className="footer-tagline">
              A considered workspace for the next chapter of your career.
            </p>
          </div>

          {/* Product */}
          <div className="footer-col">
            <h3 className="footer-col-title">Product</h3>
            <Link to="/">Home</Link>
            <Link to="/workspace">Workspace</Link>
            <Link to="/dashboard">Tracker</Link>
            <Link to="/history">History</Link>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h3 className="footer-col-title">Company</h3>
            <Link to="/about">About</Link>
          </div>

          {/* Legal */}
          <div className="footer-col">
            <h3 className="footer-col-title">Legal</h3>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/settings">Settings</Link>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h3 className="footer-col-title">Contact</h3>
            <a href="https://github.com/farhan0haris" target="_blank" rel="noreferrer">GitHub</a>
            <a href="mailto:farhanharis100@gmail.com">Email</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            &copy; {new Date().getFullYear()} Letterly AI. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
