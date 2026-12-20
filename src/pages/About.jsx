import FolioArtifact from '../components/FolioArtifact';
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Sparkles, Shield, Cpu, Code, User } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <div className="about-page fade-in">
      <Helmet>
        <title>About Letterly AI — Product Information & Privacy</title>
        <meta name="description" content="Learn about Letterly AI, how our AI cover letter generator works, our client-side privacy model, and technology stack." />
      </Helmet>

      <div className="about-container">
        {/* Header */}
        <header className="about-header-block folio-route-header"><div>
          <span className="editorial-kicker">05 / STUDIO NOTES</span><h1 className="about-main-title">Good work deserves good words.</h1>
          <p className="about-lead-desc">
            An application workspace for turning real experience into clear, considered writing.
          </p></div><FolioArtifact variant="pages"/>
        </header>

        {/* 1. What is Letterly AI? */}
        <section className="about-section">
          <h2 className="section-heading">What is Letterly AI?</h2>
          <div className="content-card">
            <p className="about-description">
              Letterly AI eliminates the repetitive task of writing custom cover letters from scratch for every job application.
            </p>
            <p className="about-description">
              By combining your uploaded resume details with a target job description, Letterly drafts tailored cover letters, application emails, and recruiter messages in seconds—keeping your experience authentic without exaggeration.
            </p>
          </div>
        </section>

        {/* 2. How It Works */}
        <section className="about-section">
          <h2 className="section-heading">How It Works</h2>
          <div className="content-card">
            <ol className="about-steps-list">
              <li>
                <strong>Upload Resume:</strong> Upload your PDF, DOCX, or TXT resume to extract your work profile.
              </li>
              <li>
                <strong>Provide Job Details:</strong> Enter the target company name, position, and paste the job description.
              </li>
              <li>
                <strong>Choose Tone & Generate:</strong> Select your preferred writing style (e.g. Professional, Confident, Concise) and generate a tailored application.
              </li>
              <li>
                <strong>Export & Apply:</strong> Edit or copy the output, or download it as a formatted PDF file.
              </li>
            </ol>
          </div>
        </section>

        {/* 3. Technology */}
        <section className="about-section">
          <h2 className="section-heading">
            <Cpu size={20} className="heading-icon" />
            Technology Stack
          </h2>
          <div className="tech-grid">
            <div className="tech-card">
              <div className="tech-icon-wrapper"><Sparkles size={18} /></div>
              <h3>Groq AI</h3>
              <p>Powered by Groq's high-speed inference engine running Llama-3 70B models for fast text generation.</p>
            </div>
            <div className="tech-card">
              <div className="tech-icon-wrapper"><Code size={18} /></div>
              <h3>React & Vite</h3>
              <p>Built as a responsive Single Page Application (SPA) prioritizing performance and fast rendering.</p>
            </div>
            <div className="tech-card">
              <div className="tech-icon-wrapper"><Shield size={18} /></div>
              <h3>Local Browser Storage</h3>
              <p>Saved profiles and history are stored in your browser. Relevant content is sent through our server endpoint to Groq for AI processing.</p>
            </div>
          </div>
        </section>

        {/* 4. Privacy */}
        <section className="about-section">
          <h2 className="section-heading">
            <Shield size={20} className="heading-icon" />
            Local-First Privacy Model
          </h2>
          <div className="content-card privacy-card">
            <p className="about-description">
              Your resume and contact information belong strictly to you:
            </p>
            <ul>
              <li><strong>No Databases:</strong> We do not run external databases to collect or track your personal resumes or document text.</li>
              <li><strong>Local Storage:</strong> Generated letters and application profiles are saved inside your browser's local memory (`localStorage`).</li>
              <li><strong>API Keys:</strong> AI features use a server-configured Groq key. Visitors do not need their own key; service usage limits apply.</li>
            </ul>
          </div>
        </section>

        {/* 5. Developer */}
        <section className="about-section">
          <h2 className="section-heading">
            <User size={20} className="heading-icon" />
            Developer
          </h2>
          <div className="content-card">
            <p className="about-description">
              Designed and developed by <strong>Farhan Haris</strong> as an open, accessible productivity tool for candidates.
            </p>
            <div className="about-dev-links">
              <a href="https://github.com/farhan0haris" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                GitHub Profile
              </a>
              <a href="mailto:farhanharis100@gmail.com" className="btn btn-outline btn-sm">
                Contact via Email
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
