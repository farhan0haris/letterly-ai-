import FolioArtifact from '../components/FolioArtifact';
import React from 'react';
import { Helmet } from 'react-helmet-async';
import './About.css';

export default function PrivacyPolicy() {
  return (
    <div className="about-page folio-legal-page">
      <Helmet>
        <title>Privacy Policy — Letterly AI</title>
        <meta name="description" content="Learn how Letterly AI handles your data. Local-first architecture, no databases, no tracking." />
      </Helmet>

      <div className="about-container">
        <header className="folio-route-header"><div><span className="editorial-kicker">06 / DATA & PRIVACY</span><h1 className="page-title">Privacy Policy</h1>
        <p className="page-subtitle">Last updated: December 20, 2026</p></div><FolioArtifact variant="legal"/></header>

        <div className="legal-content">
          <section className="legal-section">
            <h2>1. Information We Collect</h2>
            <p>Letterly AI is a client-side web application. We do not collect personal information through account registration, as no accounts exist. The only information processed is what you voluntarily provide during use: resume text, job descriptions, and configuration preferences.</p>
          </section>

          <section className="legal-section">
            <h2>2. Resume and Job Description Data</h2>
            <p>When you upload a resume or paste a job description, the text is extracted and processed locally in your browser. Resume text and job description text are sent through our Vercel API to Groq solely for the purpose of generating application materials. The application does not intentionally persist this content in a backend database; hosting and AI providers process requests under their own policies.</p>
          </section>

          <section className="legal-section">
            <h2>3. How Information Is Used</h2>
            <p>Your data is used exclusively to:</p>
            <ul>
              <li>Parse resume content into a structured profile</li>
              <li>Extract job requirements from descriptions</li>
              <li>Generate tailored cover letters and application materials via the Groq API</li>
              <li>Store your preferences and history locally in your browser</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. AI Processing</h2>
            <p>Letterly AI sends resume text and job descriptions to the Groq API for AI-powered text generation. Groq's processing and data handling are governed by <a href="https://groq.com/privacy" target="_blank" rel="noopener noreferrer">Groq's Privacy Policy</a>. We do not control how Groq handles data sent to their API.</p>
          </section>

          <section className="legal-section">
            <h2>5. Local Storage</h2>
            <p>Saved documents, resume profiles, application history, preferences are stored in browser localStorage. Relevant content is sent to Groq for AI operations; optional job URL extraction sends the supplied URL to AllOrigins.</p>
          </section>

          <section className="legal-section">
            <h2>6. Cookies and Tracking</h2>
            <p>We do not use cookies, analytics scripts, or third-party tracking services. We do not use advertising networks or data brokers.</p>
          </section>

          <section className="legal-section">
            <h2>7. Third-Party Services</h2>
            <ul>
              <li><strong>Groq API:</strong> Used for AI text generation. Resume text and job descriptions are transmitted to Groq's servers during generation.</li>
              <li><strong>AllOrigins:</strong> Receives the job posting URL you provide for text extraction. Avoid submitting private or sensitive URLs.</li>
              <li><strong>Vercel:</strong> Hosts the application and processes AI requests through a server function.</li>
              <li><strong>Google Fonts:</strong> Loads the Inter typeface.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>8. Data Retention</h2>
            <p>Since all data is stored in your browser's localStorage, data persists until you manually clear it through the Settings page, clear your browser data, or uninstall the browser. We have no ability to retain or access your data.</p>
          </section>

          <section className="legal-section">
            <h2>9. Data Deletion</h2>
            <p>You can delete all locally stored data at any time through the Settings page ("Clear All Local Data") or by clearing your browser's storage for this site.</p>
          </section>

          <section className="legal-section">
            <h2>10. Security</h2>
            <p>Data transmitted to the Groq API is sent over HTTPS. The application uses a server-configured Groq key, not a key entered by visitors. Browser localStorage is not an encrypted vault. We recommend using your own device.</p>
          </section>

          <section className="legal-section">
            <h2>11. User Rights</h2>
            <p>Since we do not collect or store your data on any server, there is no server-side data to request, export, or delete. You can manage locally saved data in your browser. For data processed by external providers, consult their respective policies.</p>
          </section>

          <section className="legal-section">
            <h2>12. Children's Privacy</h2>
            <p>Letterly AI is not directed at children under 13. We do not knowingly collect information from children.</p>
          </section>

          <section className="legal-section">
            <h2>13. Changes to This Policy</h2>
            <p>We may update this Privacy Policy periodically. Changes will be reflected on this page with an updated date.</p>
          </section>

          <section className="legal-section">
            <h2>14. Contact</h2>
            <p>For questions about this Privacy Policy, contact: <a href="mailto:farhanharis100@gmail.com">farhanharis100@gmail.com</a></p>
          </section>
        </div>
      </div>
    </div>
  );
}
