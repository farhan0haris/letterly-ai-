import React, { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { Sparkles, Code, BrainCircuit, Download, Shield, Mail, User, HeartHandshake } from 'lucide-react';
import './About.css';

const SceneWrapper = lazy(() => import('../components/three/SceneWrapper'));
const ProcessFlow3D = lazy(() => import('../components/three/ProcessFlow3D'));

const InstagramSvg = ({ size = 20, className = '' }) => (
  <svg 
    width={size} 
    height={size} 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default function About() {
  return (
    <div className="about-page fade-in">
      <Helmet>
        <title>About Letterly AI — Built to make job applications easier.</title>
        <meta name="description" content="Discover why Letterly AI was built, our client-side privacy philosophy, and how we help candidates land roles faster." />
      </Helmet>

      <div className="about-container">
        {/* Header Block */}
        <header className="about-header-block">
          <h1 className="about-main-title">Built to make job applications easier.</h1>
          <p className="about-lead-desc">
            Letterly AI is a structured workspace designed to remove the frustration and repetitive work from custom-tailoring job application materials.
          </p>
        </header>

        {/* 3D System Architecture Visualization */}
        <section className="about-section about-3d-pipeline-section">
          <h2 className="section-heading text-center" style={{ marginBottom: 12 }}>3D System Pipeline</h2>
          <p className="about-note text-center" style={{ marginBottom: 24 }}>
            An end-to-end local document transformation workflow.
          </p>
          <div className="about-3d-canvas-container" style={{ width: '100%', height: 260, position: 'relative' }}>
            <Suspense fallback={<div className="about-3d-fallback-placeholder">Pipeline Visualization</div>}>
              <SceneWrapper cameraPosition={[0, 0, 4.8]} fov={45}>
                <ProcessFlow3D />
              </SceneWrapper>
            </Suspense>
          </div>
        </section>

        {/* Why Letterly Exists & Who It Helps */}
        <section className="about-section">
          <h2 className="section-heading">Why We Exist</h2>
          <div className="content-card">
            <p className="about-description">
              Candidates stand out best when their application materials directly address a role's unique requirements. However, manually rewriting cover letters, customized emails, and follow-up notes for dozens of applications is incredibly time-consuming.
            </p>
            <p className="about-description">
              Letterly AI solves this problem. It parses your resume details into a reusable local profile, analyzes targeted job descriptions, checks ATS keyword matches, and drafts comprehensive outreach packages in seconds. It helps students, fresh graduates, and career changers apply at scale without sending generic materials.
            </p>
          </div>
        </section>

        {/* Data & AI Privacy */}
        <section className="about-section">
          <h2 className="section-heading">
            <Shield size={20} className="heading-icon" />
            Our Privacy Philosophy
          </h2>
          <div className="content-card privacy-card">
            <p className="about-description">
              Your professional history and personal contact details belong strictly to you. Letterly AI operates on a strict **local-first privacy model**:
            </p>
            <ul>
              <li><strong>No Databases:</strong> We do not run server-side databases to store your resumes, cover letters, or login accounts.</li>
              <li><strong>Local Storage:</strong> All files, parsed profiles, notes, and generated document packages reside entirely inside your browser's local memory cache.</li>
              <li><strong>Direct AI Connection:</strong> When you provide your own Groq API key, it is kept strictly on your local device and used to communicate directly with the Groq inference endpoints without third-party logging.</li>
            </ul>
          </div>
        </section>

        {/* Technical Architecture & Stack */}
        <section className="about-section">
          <h2 className="section-heading">Technology & Architecture</h2>
          <p className="about-note" style={{ marginBottom: '24px' }}>
            Letterly is engineered as a lightweight, client-side Single Page Application (SPA).
          </p>
          <div className="tech-grid">
            <div className="tech-card">
              <div className="tech-icon-wrapper"><Sparkles size={18} /></div>
              <div className="tech-content">
                <h3 className="tech-title">Groq API</h3>
                <p className="tech-description">Inference engine utilizing Llama 3.3 70B for high-speed document tailored draft generation.</p>
              </div>
            </div>
            <div className="tech-card">
              <div className="tech-icon-wrapper"><BrainCircuit size={18} /></div>
              <div className="tech-content">
                <h3 className="tech-title">Local Parsing</h3>
                <p className="tech-description">Client-side document text extraction using PDF.js and Mammoth.js to format profiles.</p>
              </div>
            </div>
            <div className="tech-card">
              <div className="tech-icon-wrapper"><Code size={18} /></div>
              <div className="tech-content">
                <h3 className="tech-title">React & Vite</h3>
                <p className="tech-description">Responsive modular user interface styled using pure CSS custom variables.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Developer & Contact */}
        <section className="about-section">
          <h2 className="section-heading">
            <User size={20} className="heading-icon" />
            Developer & Feedback
          </h2>
          <div className="dev-card">
            <div className="dev-header">
              <div className="dev-avatar-glow">FH</div>
              <div>
                <h3 className="dev-name">Farhan Haris</h3>
                <span className="dev-role">Software Engineer & Designer</span>
              </div>
            </div>

            <div className="dev-feedback-box">
              <p className="feedback-title">
                <HeartHandshake size={16} /> Have suggestion or need help?
              </p>
              <p className="feedback-text">
                Letterly AI is actively built to support modern job seekers. If you have feature suggestions or layout feedback, feel free to get in touch.
              </p>
            </div>

            <div className="dev-contact-grid">
              <a href="mailto:farhanharis100@gmail.com" className="contact-card">
                <div className="contact-icon email-icon">
                  <Mail size={18} />
                </div>
                <div className="contact-details">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">farhanharis100@gmail.com</span>
                </div>
              </a>

              <a href="https://instagram.com/_farhan.haris" target="_blank" rel="noopener noreferrer" className="contact-card">
                <div className="contact-icon insta-icon">
                  <InstagramSvg size={18} />
                </div>
                <div className="contact-details">
                  <span className="contact-label">Instagram</span>
                  <span className="contact-value">@_farhan.haris</span>
                </div>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
