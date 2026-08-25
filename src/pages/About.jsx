import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Sparkles, Code, BrainCircuit, Download, Shield, Mail, User, HeartHandshake } from 'lucide-react';
import './About.css';

const InstagramSvg = ({ size = 22, className = '' }) => (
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

const TechCard = ({ icon: Icon, title, description }) => (
  <div className="tech-card">
    <div className="tech-icon-wrapper">
      <Icon className="tech-icon" size={20} />
    </div>
    <div className="tech-content">
      <h3 className="tech-title">{title}</h3>
      <p className="tech-description">{description}</p>
    </div>
  </div>
);

export default function About() {
  const technologies = [
    { icon: Sparkles, title: 'Groq AI (Llama 3.3)', description: 'Ultra-fast AI inference for natural language generation and understanding.' },
    { icon: Code, title: 'React & Vite', description: 'Lightning-fast reactive client application architecture.' },
    { icon: BrainCircuit, title: 'Local AI Parsing', description: 'Advanced heuristics to structure experience lists inside browser memory.' },
    { icon: Download, title: 'Document Exporter', description: 'Lightweight PDF and Word formatting engine ready for submission.' }
  ];

  return (
    <div className="about-page">
      <Helmet>
        <title>About Letterly AI - Our Mission & Privacy</title>
        <meta name="description" content="Learn about Letterly AI, our privacy philosophy, and how we help candidates land roles faster with tailored application materials." />
        <link rel="canonical" href="https://letterly-ai.vercel.app/about" />
      </Helmet>
      
      <div className="about-container">
        {/* Section 1: Introduction & Mission */}
        <section className="about-section">
          <h1 className="page-title">
            About Letterly AI
          </h1>
          <div className="content-card">
            <p className="about-lead">
              Letterly AI is a professional career workspace designed to remove the frustration from repetitive job applications. 
            </p>
            <p className="about-description">
              We believe candidates stand out best when their application materials directly address a role's unique requirements. Instead of sending generic cover letters, Letterly AI parses your resume profile, structures job requirements, checks ATS keyword matches, and drafts customized outreach packages in seconds.
            </p>
          </div>
        </section>

        {/* Section 2: Privacy Philosophy */}
        <section className="about-section">
          <div className="content-card privacy-card">
            <div className="privacy-header">
              <Shield size={24} className="privacy-icon" />
              <h2>Privacy by Design</h2>
            </div>
            <p className="about-description">
              Your professional details belong to you. Letterly AI operates under a strict local-first privacy model. Resumes, pasted job descriptions, and generated letters are stored solely inside your browser's local memory cache. 
            </p>
            <p className="about-description">
              We run zero databases or server-side logging systems to collect your personal details. If you use a custom Groq API key, it is saved securely on your device and sent directly to the Groq API endpoint without intermediary tracking.
            </p>
          </div>
        </section>

        {/* Section 3: Technology Stack */}
        <section className="about-section">
          <h2 className="section-heading">Technology Stack</h2>
          <div className="tech-grid">
            {technologies.map((tech, index) => (
              <TechCard key={index} {...tech} />
            ))}
          </div>
        </section>

        {/* Section 4: Developer & Contact */}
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
                <HeartHandshake size={18} /> Have suggestions or need assistance?
              </p>
              <p className="feedback-text">
                Letterly AI is actively built to support modern job seekers. If you have feature requests, visual suggestions, or feedback, feel free to get in touch.
              </p>
            </div>

            <div className="dev-contact-grid">
              <a href="mailto:farhanharis100@gmail.com" className="contact-card">
                <div className="contact-icon email-icon">
                  <Mail size={20} />
                </div>
                <div className="contact-details">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">farhanharis100@gmail.com</span>
                </div>
              </a>

              <a href="https://instagram.com/_farhan.haris" target="_blank" rel="noopener noreferrer" className="contact-card">
                <div className="contact-icon insta-icon">
                  <InstagramSvg size={20} />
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
