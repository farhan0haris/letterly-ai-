import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Upload, Sparkles, FileText, Download, Copy, History, Sliders, ChevronDown, Check
} from 'lucide-react';
import './Landing.css';

/* ── FAQ Accordion Item ── */
const FAQItem = ({ id, question, answer, isOpen, onToggle }) => (
  <div className={`faq-item ${isOpen ? 'open' : ''}`}>
    <button
      className="faq-question-btn"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={id}
      type="button"
    >
      <span>{question}</span>
      <ChevronDown className="faq-chevron" size={16} />
    </button>
    <div id={id} className="faq-answer-panel" role="region" aria-hidden={!isOpen}>
      <div className="faq-answer-inner">
        <p>{answer}</p>
      </div>
    </div>
  </div>
);

export default function Landing() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    { id: 'faq-1', q: 'What is Letterly AI?', a: 'Letterly AI is an AI-powered cover letter generator designed to help job seekers generate tailored cover letters, application emails, and recruiter messages based on their resume and job description.' },
    { id: 'faq-2', q: 'How does resume upload work?', a: 'Upload your PDF, DOCX, or TXT resume. File text is extracted on your device and sent to Groq to create your application profile.' },
    { id: 'faq-3', q: 'Where is my data stored?', a: 'Saved profiles and documents are kept in your browser. Relevant content is sent through our server endpoint to Groq for AI processing; optional job URL extraction uses AllOrigins.' },
    { id: 'faq-4', q: 'Can I export my cover letter?', a: 'Yes. You can copy the generated text directly to your clipboard or download it as a formatted PDF file.' }
  ];

  return (
    <div className="landing-page">
      <Helmet>
        <title>Letterly AI — Write Better Cover Letters, Faster</title>
        <meta name="description" content="Generate personalized, ATS-friendly cover letters in seconds with AI. Upload your resume, add the job description, and get a tailored application." />
      </Helmet>

      {/* ════ 1. HERO ════ */}
      <section className="hero">
        <div className="container hero-grid">
          {/* Left Text Column */}
          <div className="hero-text">
            <span className="hero-eyebrow">AI COVER LETTER GENERATOR</span>
            <h1 className="hero-title">Write better cover letters, faster.</h1>
            <p className="hero-subtitle">
              Upload your resume, add the job description, and generate a personalized cover letter tailored to the role.
            </p>
            <div className="hero-actions">
              <Link to="/workspace" className="btn btn-primary">
                Create a Cover Letter <ArrowRight size={16} />
              </Link>
              <a href="#how-it-works" className="btn btn-outline">
                How It Works
              </a>
            </div>
            <div className="hero-trust">
              <span>⚡ Fast & Instant</span>
              <span className="trust-sep" />
              <span>🔒 Local-first storage</span>
              <span className="trust-sep" />
              <span>📄 PDF Download</span>
            </div>
          </div>

          {/* Right Product Preview Mockup */}
          <div className="hero-preview-wrapper">
            <div className="product-preview-card">
              <div className="preview-card-header">
                <span className="preview-dot" />
                <span className="preview-dot" />
                <span className="preview-dot" />
                <span className="preview-title">Letterly AI Generator</span>
              </div>
              <div className="preview-card-body">
                <div className="preview-input-column">
                  <div className="preview-field">
                    <span className="field-label">Target Role</span>
                    <span className="field-val">Stripe — Senior Frontend Engineer</span>
                  </div>
                  <div className="preview-field">
                    <span className="field-label">Uploaded Resume</span>
                    <span className="field-val highlight">✓ resume_alex_chen.pdf</span>
                  </div>
                  <div className="preview-field">
                    <span className="field-label">Writing Tone</span>
                    <span className="field-val">Confident & Professional</span>
                  </div>
                </div>

                <div className="preview-divider" />

                <div className="preview-output-column">
                  <div className="preview-output-header">
                    <Sparkles size={14} className="sparkle-icon" />
                    <span>Tailored Cover Letter</span>
                  </div>
                  <p className="preview-doc-text">
                    Dear Hiring Team at Stripe,
                    <br /><br />
                    I am excited to apply for the Senior Frontend Engineer position. With 5+ years of experience building high-scale React applications...
                  </p>
                  <div className="preview-actions">
                    <span className="mini-badge">Copy</span>
                    <span className="mini-badge active">PDF Download</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ 2. HOW IT WORKS ════ */}
      <section id="how-it-works" className="how-it-works-section">
        <div className="container">
          <h2 className="section-title text-center">How It Works</h2>
          <p className="section-subtitle text-center">Three simple steps to a tailored job application.</p>

          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">01</span>
              <div className="step-icon-box"><Upload size={20} /></div>
              <h3>Upload Resume</h3>
              <p>Add your existing PDF, DOCX, or TXT resume to extract your key experience.</p>
            </div>

            <div className="step-card">
              <span className="step-number">02</span>
              <div className="step-icon-box"><FileText size={20} /></div>
              <h3>Add Job Details</h3>
              <p>Enter the company name, target position, and paste the job description.</p>
            </div>

            <div className="step-card">
              <span className="step-number">03</span>
              <div className="step-icon-box"><Sparkles size={20} /></div>
              <h3>Generate & Export</h3>
              <p>Get a personalized cover letter. Edit, copy, or download as a formatted PDF.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ════ 3. KEY FEATURES ════ */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title text-center">Key Features</h2>
          <p className="section-subtitle text-center">Everything you need to apply to roles with confidence.</p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><Sparkles size={20} /></div>
              <h3>AI-Powered Generation</h3>
              <p>Craft custom cover letters tailored directly to specific job description requirements using AI.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><Sliders size={20} /></div>
              <h3>Multiple Writing Tones</h3>
              <p>Choose from Professional, Formal, Friendly, Confident, Concise, or Persuasive tones.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><Upload size={20} /></div>
              <h3>Resume Upload</h3>
              <p>Upload your PDF, Word, or text resume directly to extract your profile and skills automatically.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><Download size={20} /></div>
              <h3>PDF & Word Export</h3>
              <p>Export your generated cover letters directly as clean, formatted PDF or Word documents.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><Copy size={20} /></div>
              <h3>Copy & Edit</h3>
              <p>Directly edit generated content inside the browser or copy text to your clipboard with one click.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><History size={20} /></div>
              <h3>Application History</h3>
              <p>All generated cover letters and application profiles are saved locally for easy retrieval.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ════ 4. FAQ ════ */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title text-center">Frequently Asked Questions</h2>
          <p className="section-subtitle text-center">Common questions about Letterly AI.</p>
          <div className="faq-list">
            {faqs.map((faq) => (
              <FAQItem
                key={faq.id}
                id={faq.id}
                question={faq.q}
                answer={faq.a}
                isOpen={openFaq === faq.id}
                onToggle={() => setOpenFaq((prev) => (prev === faq.id ? null : faq.id))}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ════ 5. FINAL CTA ════ */}
      <section className="cta-section">
        <div className="container text-center">
          <h2 className="cta-title">Ready to write your next cover letter?</h2>
          <p className="cta-subtitle">Generate a custom application package tailored to your target role in seconds.</p>
          <Link to="/workspace" className="btn btn-primary">
            Create a Cover Letter <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
