import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { 
  Sparkles, ArrowRight, UploadCloud, FileText, CheckCircle2, ChevronRight, 
  BarChart3, Mail, KanbanSquare, Shield, HelpCircle, ChevronDown, Check, X, ClipboardCopy
} from 'lucide-react';
import ElasticMesh from '../components/ElasticMesh';
import { playButtonSound } from '../utils/soundDesign';
import './Landing.css';

const LinkedInSvg = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0h.003z"/>
  </svg>
);

const FAQItem = ({ id, question, answer, isOpen, onToggle }) => {
  return (
    <div className={`faq-item ${isOpen ? 'open' : ''}`}>
      <button
        className="faq-question-btn"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={id}
        type="button"
      >
        <span className="faq-question-text">{question}</span>
        <ChevronDown className="faq-icon" size={18} />
      </button>
      <div 
        id={id} 
        className="faq-answer-panel"
        role="region"
        aria-hidden={!isOpen}
      >
        <div className="faq-answer-content">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
};

export default function Landing() {
  const { theme } = useTheme();
  const [openFaq, setOpenFaq] = useState(null);
  const observerRef = useRef(null);

  // Dynamic mesh colors following Light/Dark themes
  const meshColors = theme === 'dark' ? {
    color1: '#1c1c1e',
    color2: '#111111',
    gridColor: '#0A84FF',
    highlight: '#FFFFFF'
  } : {
    color1: '#FFFFFF',
    color2: '#EFEFEA',
    gridColor: '#0066CC',
    highlight: '#181818'
  };

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { 
      threshold: 0.05,
      rootMargin: '0px 0px -20px 0px'
    });

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach(el => {
      if (observerRef.current) {
        observerRef.current.observe(el);
      }
    });

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  const handleToggleFaq = (idx) => {
    setOpenFaq(prev => (prev === idx ? null : idx));
  };

  const faqs = [
    { id: 'faq-1', question: 'How does Letterly AI generate application packages?', answer: 'Letterly AI parses your resume profile, details job requirements, checks ATS keyword alignment, and outputs tailored materials (standard letters, short emails, recruiter messages, and custom LinkedIn notes) aligned to your preferences.' },
    { id: 'faq-2', question: 'Is my data secure?', answer: 'Yes, absolutely. All parser operations and document structures run entirely locally inside your browser memory cache. We do not store or transmit your documents on our servers.' },
    { id: 'faq-3', question: 'What file formats are supported for resume uploading?', answer: 'Letterly AI extracts text from PDF (.pdf), Microsoft Word (.docx), and Plain Text (.txt) formats automatically.' },
    { id: 'faq-4', question: 'Can I edit the generated documents?', answer: 'Yes. The workspace provides a tabbed full-text editor for all generated documents, where you can modify the text directly or use the quick AI refinement buttons.' },
    { id: 'faq-5', question: 'Do I need my own Groq API key?', answer: 'No. Letterly AI works out of the box with a shared fallback key, but you can optionally provide your own Groq API key for unlimited fast generations.' }
  ];

  return (
    <div className="landing-page">
      <Helmet>
        <title>Letterly AI - Apply smarter. Write less.</title>
        <meta name="description" content="Your AI-powered job application workspace. Analyze resumes, match ATS keywords, and generate complete cover letter and email packages." />
        <link rel="canonical" href="https://letterly-ai.vercel.app/" />
      </Helmet>

      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>Introducing Letterly AI Workspace</span>
            </div>
            <h1 className="hero-title">
              Apply smarter.<br />Write less.
            </h1>
            <p className="hero-subtitle">
              Turn your resume and any job description into a tailored job application package in minutes. Identify ATS matches, customize writing tones, and track your pipelines.
            </p>
            <div className="hero-ctas">
              <Link to="/workspace" className="btn btn-primary btn-lg">
                Create an Application <ArrowRight size={16} />
              </Link>
              <a href="#how-it-works" className="btn btn-outline btn-lg">
                See How It Works
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="hero-trust-indicators">
              <div className="trust-indicator-item">
                <span className="trust-indicator-icon">⚡</span>
                <span>Instant Extractor</span>
              </div>
              <div className="trust-indicator-divider"></div>
              <div className="trust-indicator-item">
                <span className="trust-indicator-icon">🛡️</span>
                <span>100% Privacy</span>
              </div>
              <div className="trust-indicator-divider"></div>
              <div className="trust-indicator-item">
                <span className="trust-indicator-icon">✓</span>
                <span>ATS Optimized</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-mesh-wrapper">
              <ElasticMesh 
                color1={meshColors.color1} 
                color2={meshColors.color2} 
                gridColor={meshColors.gridColor}
                highlight={meshColors.highlight}
                showGrid={true}
                gridDensity={22}
                gridOpacity={theme === 'dark' ? 0.35 : 0.22}
                interaction="hover"
                tilt={12}
                shading={0.65}
                stiffness={0.06}
                damping={0.22}
                wobble={4}
                borderRadius={12}
              />
            </div>

            {/* Overlap hologram card */}
            <div className="hero-holo-card">
              <div className="holo-card-top">
                <div className="holo-dot"></div>
                <span>ATS Match: 92%</span>
              </div>
              <div className="holo-card-lines">
                <div className="holo-line line-lg"></div>
                <div className="holo-line line-md"></div>
                <div className="holo-line line-sm"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Preview Section */}
      <section className="preview-section reveal-on-scroll">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">The Unified Application Pipeline</h2>
            <p className="section-subtitle">See how Letterly AI structures your job outreach dynamically.</p>
          </div>

          <div className="staged-preview-layout">
            <div className="preview-stage stage-1">
              <div className="stage-num">01</div>
              <h4>Input Profile</h4>
              <div className="mini-card">
                <div className="card-header-bar">
                  <span>resume_v2.pdf</span>
                </div>
                <div className="mini-bars">
                  <div className="bar width-90"></div>
                  <div className="bar width-70"></div>
                  <div className="bar width-80"></div>
                </div>
              </div>
            </div>
            <div className="preview-connector"><ChevronRight size={24} /></div>
            <div className="preview-stage stage-2">
              <div className="stage-num">02</div>
              <h4>Match Analysis</h4>
              <div className="mini-card text-center flex-center">
                <div className="score-circle">88%</div>
                <span className="score-lbl">ATS Keywords Found</span>
              </div>
            </div>
            <div className="preview-connector"><ChevronRight size={24} /></div>
            <div className="preview-stage stage-3">
              <div className="stage-num">03</div>
              <h4>Tailored Outputs</h4>
              <div className="mini-card">
                <div className="tabs-row">
                  <span className="tab-pill active">Letter</span>
                  <span className="tab-pill">Email</span>
                </div>
                <div className="mini-bars mt-2">
                  <div className="bar width-100"></div>
                  <div className="bar width-90"></div>
                  <div className="bar width-60"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works Section */}
      <section id="how-it-works" className="workflow-section reveal-on-scroll">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How Letterly AI Works</h2>
            <p className="section-subtitle">
              Accelerate your job search with a structured application pipeline.
            </p>
          </div>
          <div className="workflow-grid">
            <div className="workflow-card">
              <div className="workflow-step">01</div>
              <div className="workflow-icon-wrapper">
                <UploadCloud size={24} />
              </div>
              <h3 className="workflow-title">Upload Resume</h3>
              <p className="workflow-desc">
                Drop your PDF or DOCX resume. Our parser organizes your skills and achievements into a profile.
              </p>
            </div>

            <div className="workflow-card">
              <div className="workflow-step">02</div>
              <div className="workflow-icon-wrapper">
                <FileText size={24} />
              </div>
              <h3 className="workflow-title">Add Job Description</h3>
              <p className="workflow-desc">
                Paste the target job description. The AI extracts requirements, keywords, and responsibilities.
              </p>
            </div>

            <div className="workflow-card">
              <div className="workflow-step">03</div>
              <div className="workflow-icon-wrapper">
                <BarChart3 size={24} />
              </div>
              <h3 className="workflow-title">Analyze Your Match</h3>
              <p className="workflow-desc">
                Get an instant ATS match score. Identify missing skills and receive direct formatting suggestions.
              </p>
            </div>

            <div className="workflow-card">
              <div className="workflow-step">04</div>
              <div className="workflow-icon-wrapper">
                <Sparkles size={24} />
              </div>
              <h3 className="workflow-title">Generate Application</h3>
              <p className="workflow-desc">
                Create a full document package: Cover Letter, application emails, and personalized LinkedIn connection notes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Resume + Job Description Analysis */}
      <section className="detail-feature-section reveal-on-scroll">
        <div className="container split-feature-grid">
          <div className="feature-text">
            <div className="feature-badge">01. Dynamic Parsing</div>
            <h2>Editable Resume Profiles</h2>
            <p>Our intelligent local file parser extracts your skills, certifications, projects, and work history. Verify and correct your details once inside an interactive form, saving them as your active resume profile for future applications.</p>
            <div className="feature-bullets">
              <div className="bullet"><Check size={16} /> Extracted profile fields are fully editable</div>
              <div className="bullet"><Check size={16} /> Save multiple resume variations</div>
              <div className="bullet"><Check size={16} /> Local caching ensures maximum loading speed</div>
            </div>
          </div>
          <div className="feature-visual-box">
            <div className="mockup-form-panel">
              <div className="mockup-field">
                <label>Candidate Name</label>
                <div className="mockup-input">Sarah Johnson</div>
              </div>
              <div className="mockup-field">
                <label>Key Skills</label>
                <div className="mockup-tags">
                  <span>React</span><span>TypeScript</span><span>REST APIs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ATS Matching */}
      <section className="detail-feature-section bg-secondary reveal-on-scroll">
        <div className="container split-feature-grid reverse">
          <div className="feature-visual-box">
            <div className="mockup-ats-panel">
              <div className="ats-circle-score">90%</div>
              <div className="ats-compare-tags">
                <span className="tag matched"><Check size={10} /> JavaScript</span>
                <span className="tag matched"><Check size={10} /> REST APIs</span>
                <span className="tag missing"><X size={10} /> Docker</span>
              </div>
            </div>
          </div>
          <div className="feature-text">
            <div className="feature-badge">02. ATS Keywords Alignment</div>
            <h2>ATS Match Insights</h2>
            <p>Verify matching keywords and required skills before submitting your application. Identify missing experience highlights and receive direct recommendations to adjust your resume wording for better scanning odds.</p>
            <div className="feature-bullets">
              <div className="bullet"><Check size={16} /> Match Score based on exact requirement keys</div>
              <div className="bullet"><Check size={16} /> Clear lists of missing skills vs matched tags</div>
              <div className="bullet"><Check size={16} /> Real-time suggestions on experience formatting</div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Document Generation */}
      <section className="detail-feature-section reveal-on-scroll">
        <div className="container split-feature-grid">
          <div className="feature-text">
            <div className="feature-badge">03. Copywriting Engine</div>
            <h2>Full Application Packages</h2>
            <p>Letterly AI doesn't stop at cover letters. It generates a full outreach package optimized for tone and experience limits, including standard letters, recruiter emails, and short LinkedIn connection notes.</p>
            <div className="feature-bullets">
              <div className="bullet"><Check size={16} /> 6 document packages generated simultaneously</div>
              <div className="bullet"><Check size={16} /> Inline quick refinement triggers (Brevity, Professionalism)</div>
              <div className="bullet"><Check size={16} /> Multi-template formatting support for PDF and Word</div>
            </div>
          </div>
          <div className="feature-visual-box">
            <div className="mockup-docs-list">
              <div className="mockup-doc-row active">
                <FileText size={16} />
                <span>Cover Letter</span>
              </div>
              <div className="mockup-doc-row">
                <Mail size={16} />
                <span>Recruiter Email</span>
              </div>
              <div className="mockup-doc-row">
                <LinkedInSvg />
                <span>LinkedIn Connect</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Application Tracking */}
      <section className="detail-feature-section bg-secondary reveal-on-scroll">
        <div className="container split-feature-grid reverse">
          <div className="feature-visual-box">
            <div className="mockup-kanban-board">
              <div className="mockup-board-col">
                <label>Draft</label>
                <div className="board-mini-card">Stripe</div>
              </div>
              <div className="mockup-board-col">
                <label>Applied</label>
                <div className="board-mini-card active">Google</div>
              </div>
              <div className="mockup-board-col">
                <label>Interview</label>
                <div className="board-mini-card">Figma</div>
              </div>
            </div>
          </div>
          <div className="feature-text">
            <div className="feature-badge">04. Job Tracking Database</div>
            <h2>Interactive Kanban Tracker</h2>
            <p>Stop managing your job search in messy spreadsheets. Log applications directly into our database to manage interview schedules, review generated document bundles, and track your active response rates.</p>
            <div className="feature-bullets">
              <div className="bullet"><Check size={16} /> Drag and drop status cards between tracking phases</div>
              <div className="bullet"><Check size={16} /> Inline notes logging and interview date schedules</div>
              <div className="bullet"><Check size={16} /> View historical documents directly from the card details</div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Accordion Section */}
      <section className="faq-section reveal-on-scroll">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Common queries regarding our data privacy, processing, and document exports.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <FAQItem 
                key={faq.id} 
                id={faq.id}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFaq === faq.id}
                onToggle={() => handleToggleFaq(faq.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Call to Action */}
      <section className="cta-banner reveal-on-scroll">
        <div className="container">
          <h2>Apply smarter. Write less.</h2>
          <p>Get started with Letterly AI today and organize your job applications in a single workspace.</p>
          <div className="cta-buttons">
            <Link to="/workspace" className="btn btn-primary btn-lg">
              Start Workspace Pipeline <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
