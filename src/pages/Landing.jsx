import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight, UploadCloud, FileSearch, BarChart3, Sparkles,
  ChevronDown, Check, X, Mail, Layers, Compass
} from 'lucide-react';
import './Landing.css';

const SceneWrapper = lazy(() => import('../components/three/SceneWrapper'));
const DocumentStack = lazy(() => import('../components/three/DocumentStack'));
const TIEFighter = lazy(() => import('../components/three/TIEFighter'));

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
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('is-visible');
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal-section').forEach((el) => {
      observerRef.current.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  const faqs = [
    { id: 'faq-1', q: 'What is Letterly AI?', a: 'Letterly AI is an AI-powered job application workspace designed to help candidates generate highly tailored cover letters, application emails, and recruiter messages based on their resume and specific job requirements.' },
    { id: 'faq-2', q: 'Do I need my own Groq API key?', a: 'No. Letterly AI operates out-of-the-box using a shared fallback API key. However, you can save your own Groq API key in Settings to enjoy unlimited, high-speed generation rates.' },
    { id: 'faq-3', q: 'How does the parser handle my resume file?', a: 'Letterly parses PDF, DOCX, and TXT files locally. The content is structured into an editable profile that you can save and modify as needed to create custom tailored packages.' },
    { id: 'faq-4', q: 'Where is my personal resume data stored?', a: 'All files, experience logs, preferences, and generated outreach packages remain cached inside your browser\'s local storage. We do not use databases, and no document files are saved on our servers.' },
    { id: 'faq-5', q: 'Can I customize the writing style of my documents?', a: 'Yes. The generator supports six tone profiles (Professional, Formal, Friendly, Confident, Concise, and Persuasive) and allows you to adjust lengths (Short, Standard, and Long) dynamically.' },
    { id: 'faq-6', q: 'How does the ATS keyword matcher work?', a: 'The analyzer parses requirement terms from the job posting, compares them against your resume skills, and outputs a checklist of matched vs. missing keywords to guide your final formatting adjustments.' },
    { id: 'faq-7', q: 'Can I export the generated letters?', a: 'Yes. You can directly copy output text, download structured cover letters as PDFs, or export shorter templates and recruiter emails as Word (.docx) files.' }
  ];

  return (
    <div className="landing-page">
      <Helmet>
        <title>Letterly AI — AI Job Application Workspace</title>
        <meta name="description" content="AI job application workspace. Tailor your resume, check ATS matches, generate professional outreach letters, and organize your job search." />
      </Helmet>

      {/* ════ HERO WITH 3D DOCUMENT STACK ════ */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text-col">
            <div className="hero-eyebrow">
              <Sparkles size={13} style={{ marginRight: 6 }} />
              AI JOB APPLICATION WORKSPACE
            </div>
            <h1 className="hero-title">Apply smarter.<br />Write less.</h1>
            <p className="hero-subtitle">
              Turn your resume and a job description into a tailored application faster.
            </p>
            <div className="hero-actions">
              <Link to="/workspace" className="btn btn-primary">
                Get Started <ArrowRight size={16} />
              </Link>
              <a href="#how-it-works" className="btn btn-outline">
                See How It Works
              </a>
            </div>
            <div className="hero-trust">
              <span>⚡ Instant parsing</span>
              <span className="trust-sep" />
              <span>🔒 Privacy-focused</span>
              <span className="trust-sep" />
              <span>📄 ATS-aware keywords</span>
            </div>
          </div>

          {/* 3D Scene Container */}
          <div className="hero-3d-col">
            <div className="hero-3d-viewport">
              <Suspense fallback={
                <div className="hero-3d-fallback">
                  <div className="fallback-doc fallback-doc-1" />
                  <div className="fallback-doc fallback-doc-2" />
                </div>
              }>
                <SceneWrapper cameraPosition={[0, 0, 5.5]} fov={42}>
                  <TIEFighter />
                  <DocumentStack />
                </SceneWrapper>
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* ════ HOW IT WORKS — connected process flow ════ */}
      <section id="how-it-works" className="process-section reveal-section">
        <div className="container">
          <h2 className="section-title text-center">How Letterly AI Works</h2>
          <p className="section-subtitle text-center">A unified, visual workflow to target roles smarter.</p>

          <div className="process-flow">
            {[
              { num: '01', title: 'Resume', icon: UploadCloud, desc: 'Drop your PDF/Word profile. We organize your experience fields locally.' },
              { num: '02', title: 'Job Description', icon: FileSearch, desc: 'Paste the description. Our parser reads key requirements instantly.' },
              { num: '03', title: 'AI Analysis', icon: BarChart3, desc: 'Compare skills. Identify missing keywords and scanning gaps.' },
              { num: '04', title: 'Generate', icon: Sparkles, desc: 'Generate cover letters, emails, and connection note drafts.' },
              { num: '05', title: 'Track', icon: Compass, desc: 'Save packages to your dashboard and track job pipelines.' },
            ].map((step, i) => (
              <div key={step.num} className="process-step">
                <div className="process-step-marker">
                  <span className="process-num">{step.num}</span>
                  {i < 4 && <div className="process-connector" />}
                </div>
                <div className="process-step-content">
                  <step.icon size={20} className="process-icon" />
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ FEATURE 1: Resume Intelligence — editorial layout ════ */}
      <section className="feature-section reveal-section">
        <div className="container feature-editorial">
          <div className="feature-content">
            <span className="feature-label">Resume Intelligence</span>
            <h2>Your resume, structured and editable</h2>
            <p>
              Our local parsing parser extracts your profile blocks (education, projects, history, skills) into editable templates. Update details once and save them as reusable profiles.
            </p>
            <ul className="feature-list">
              <li><Check size={14} /> Local cache parsing (no data storage on servers)</li>
              <li><Check size={14} /> Save multiple resume variations</li>
              <li><Check size={14} /> Edit parsed fields immediately</li>
            </ul>
          </div>
          <div className="feature-mockup">
            <div className="mockup-panel">
              <div className="mockup-row">
                <span className="mockup-label">Profile</span>
                <span className="mockup-value">Sarah Johnson — SWE</span>
              </div>
              <div className="mockup-row">
                <span className="mockup-label">Extracted Skills</span>
                <div className="mockup-chips">
                  <span>React</span><span>TypeScript</span><span>REST APIs</span><span>Node.js</span>
                </div>
              </div>
              <div className="mockup-row">
                <span className="mockup-label">Education</span>
                <span className="mockup-value">B.S. Computer Science</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ FEATURE 2: ATS Matching — comparison layout ════ */}
      <section className="feature-section alt-bg reveal-section">
        <div className="container feature-editorial reverse">
          <div className="feature-mockup">
            <div className="ats-comparison">
              <div className="ats-score-ring">
                <span className="ats-pct">92%</span>
                <span className="ats-label">Match</span>
              </div>
              <div className="ats-tags-col">
                <div className="ats-tag matched"><Check size={12} /> React Component Design</div>
                <div className="ats-tag matched"><Check size={12} /> TypeScript Architecture</div>
                <div className="ats-tag missing"><X size={12} /> Docker Containers</div>
              </div>
            </div>
          </div>
          <div className="feature-content">
            <span className="feature-label">ATS Keyword Matching</span>
            <h2>Compare skill alignment before applying</h2>
            <p>
              Compare your experience terms directly against target requirements. Identify matched tags, check missing keywords, and adapt descriptions to match recruiters\' scans.
            </p>
            <ul className="feature-list">
              <li><Check size={14} /> Keyword-by-keyword checklist</li>
              <li><Check size={14} /> Clear missing skills overview</li>
              <li><Check size={14} /> Restrained matching score guides</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ════ FEATURE 3: Document Generation — full-width doc preview ════ */}
      <section className="feature-section reveal-section">
        <div className="container">
          <div className="feature-content" style={{ maxWidth: 560, marginBottom: 40 }}>
            <span className="feature-label">Application Generation</span>
            <h2>Six document templates generated in seconds</h2>
            <p>
              Get a comprehensive application package: cover letters, short notes, hiring manager emails, and custom LinkedIn connection requests.
            </p>
          </div>
          <div className="doc-tabs-preview">
            {[
              { icon: Mail, label: 'Cover Letter', active: true },
              { icon: Mail, label: 'Recruiter Email', active: false },
              { icon: Layers, label: 'LinkedIn Connection', active: false },
            ].map((tab, idx) => (
              <div key={idx} className={`doc-tab-item ${tab.active ? 'active' : ''}`}>
                <tab.icon size={16} />
                <span>{tab.label}</span>
              </div>
            ))}
          </div>
          <div className="doc-preview-body">
            <div className="doc-line w-40" />
            <div className="doc-line w-100" />
            <div className="doc-line w-90" />
            <div className="doc-line w-95" />
            <div className="doc-line w-60" />
          </div>
        </div>
      </section>

      {/* ════ FEATURE 4: Tracking — compact kanban inline ════ */}
      <section className="feature-section alt-bg reveal-section">
        <div className="container feature-editorial">
          <div className="feature-content">
            <span className="feature-label">Application Tracking</span>
            <h2>Maintain your job pipeline in one board</h2>
            <p>
              Log applications directly to your local tracking board. Drag applications from draft to applied, schedule interviews, and retrieve generated documents with one click.
            </p>
            <ul className="feature-list">
              <li><Check size={14} /> Interactive pipeline columns</li>
              <li><Check size={14} /> Simple notes logger per role</li>
              <li><Check size={14} /> Quick-action card previews</li>
            </ul>
          </div>
          <div className="feature-mockup">
            <div className="kanban-mini">
              <div className="kanban-col">
                <div className="kanban-col-header">Draft</div>
                <div className="kanban-card">Stripe — Frontend</div>
              </div>
              <div className="kanban-col">
                <div className="kanban-col-header">Applied</div>
                <div className="kanban-card highlight">Google — SWE</div>
              </div>
              <div className="kanban-col">
                <div className="kanban-col-header">Interview</div>
                <div className="kanban-card">Figma — Product Eng</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ FAQ ════ */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title text-center">Frequently Asked Questions</h2>
          <p className="section-subtitle text-center">Understand how Letterly processes your data.</p>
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

      {/* ════ FINAL CTA ════ */}
      <section className="cta-section reveal-section">
        <div className="container text-center">
          <h2 className="cta-title">Ready to apply smarter?</h2>
          <p className="cta-subtitle">Begin building tailored cover letters and tracking your pipelines today.</p>
          <Link to="/workspace" className="btn btn-primary">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
