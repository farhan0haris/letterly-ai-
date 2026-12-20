import FolioArtifact from '../components/FolioArtifact';
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import './About.css'; 

export default function NotFound() {
  return (
    <div className="folio-not-found container">
      <Helmet>
        <title>Page Not Found - Letterly AI</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      
      <FolioArtifact variant="archive"/><span className="editorial-kicker">ERR / MISSING PAGE</span>
      <h1>404<span className="folio-period">.</span></h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px', fontSize: '18px' }}>
        We couldn't find the page you were looking for. It might have been moved or doesn't exist.
      </p>
      <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none', display: 'inline-flex', padding: '12px 24px' }}>
        Return to Home
      </Link>
    </div>
  );
}
