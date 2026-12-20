import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, FileText, Check } from 'lucide-react';
import './Landing.css';

const chapters = [
  ['01', 'Collect your story.', 'Import a PDF, DOCX or TXT resume. Review and edit the extracted experience, skills and education.'],
  ['02', 'Read between the lines.', 'Understand the role, compare skills, and review an AI-estimated ATS match before writing.'],
  ['03', 'Put it into words.', 'Create six tailored documents. Refine the tone, edit every line, and export when you are ready.'],
  ['04', 'Keep moving forward.', 'Save the application to your tracker and keep interviews, offers and notes organized.']
];
const faqs = [
  ['Do I need an API key?', 'No. The hosted application uses a server-configured AI service. Usage limits and availability apply.'],
  ['What can I upload?', 'PDF, DOCX and TXT resumes. You can review and edit your extracted profile before continuing.'],
  ['Is the ATS score official?', 'No. It is an AI-generated estimate of alignment with the supplied job description, not an employer’s actual ATS score.'],
  ['Where does my information go?', 'Saved profiles and applications stay in browser storage. Relevant content is sent through the server to Groq for AI processing. Optional job URL extraction uses AllOrigins.'],
  ['Can I edit and export the results?', 'Yes. Edit or refine generated documents, copy the text, and export using the available PDF or Word-compatible document options.']
];

export default function Landing() {
  const [openFaq, setOpenFaq] = useState(null);
  return (
    <div className="landing-page editorial-home">
      <Helmet><title>Letterly AI — Make your next move.</title><meta name="description" content="A thoughtful job application workspace: resume intelligence, role matching, tailored documents and application tracking." /></Helmet>
      <section className="folio-hero container">
        <div className="folio-meta"><span>LETTERLY® / CAREER INSTRUMENTS</span><span>01—06 / DOCUMENT SYSTEM</span></div>
        <div className="folio-headline"><h1>MAKE<br/><span>YOUR</span> MOVE<span className="folio-period">.</span></h1><div className="folio-side"><p>THE APPLICATION<br/>IS YOUR OPENING LINE.</p><p>Build a complete, considered job application from the experience you already have.</p><Link to="/workspace" className="btn btn-primary">Enter the workspace <ArrowUpRight size={20}/></Link></div></div>
        <div className="folio-desk">
          <div className="folio-desk-index"><span>APPLICATION OBJECTS</span><strong>06</strong><p>One opportunity.<br/>Six documents.</p><span>ILLUSTRATIVE PREVIEW / 001</span></div>
          <div className="folio-document-stack" aria-label="Illustrative sample application documents">
            <div className="folio-sheet folio-sheet-back"><span>03 / RECRUITER EMAIL</span><i/><i/><i/></div>
            <div className="folio-sheet folio-sheet-mid"><span>02 / SHORT LETTER</span><i/><i/><i/></div>
            <article className="folio-sheet folio-sheet-front"><div className="folio-sheet-top"><span>01 / COVER LETTER</span><FileText size={20}/></div><h2>To the next<br/>opportunity.</h2><p>Dear hiring team,</p><p>My work brings together technical thinking and a genuine interest in the people who use what we build.</p><div className="folio-rule"/><p className="folio-handnote">Make it yours.</p></article>
          </div>
          <div className="folio-desk-note"><span className="folio-stamp">EDIT<br/>REVIEW<br/>SEND ↗</span><p>Not a template.<br/>A starting point.</p></div>
        </div>
        <div className="folio-meta folio-bottom"><span>NO VISITOR API KEY REQUIRED</span><span>YOUR WORDS. YOUR DECISION.</span></div>
      </section>
      <section id="how-it-works" className="folio-process container"><div className="folio-section-title"><span className="editorial-kicker">01 / WORKFLOW</span><h2>Build the<br/>case for you.</h2><p>Four chapters. One connected workspace.</p></div><div className="folio-chapters">{chapters.map(([num,title,description])=><article key={num} className="folio-chapter"><span>{num} /</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="folio-library container"><div className="folio-section-title"><span className="editorial-kicker">02 / OUTPUT</span><h2>The document index.</h2><Link to="/workspace" className="edition-text-link">Open workspace <ArrowRight size={16}/></Link></div><div className="folio-doc-grid">{['Cover letter','Short cover letter','Recruiter email','Application email','LinkedIn connection note','LinkedIn follow-up'].map((label,i)=><div key={label} className="folio-doc"><span>DOC / {String(i+1).padStart(2,'0')}</span><FileText size={26}/><h3>{label}</h3></div>)}</div></section>
      <section className="edition-section edition-faq container"><div className="edition-section-intro"><span className="editorial-kicker">03 / THE DETAILS</span><h2>Good to know.</h2><p>A few things before you begin.</p></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button type="button" className="faq-question-btn" aria-expanded={openFaq===i} aria-controls={'question-'+i} onClick={()=>setOpenFaq(openFaq===i?null:i)}>{q}<ChevronDown size={18}/></button><p id={'question-'+i} hidden={openFaq!==i} className="edition-answer">{a}</p></div>)}</div></section>
      <section className="edition-end container"><span className="editorial-kicker">THE NEXT PAGE IS YOURS.</span><h2>YOUR NEXT<br/>CHAPTER<span className="folio-period">.</span></h2><Link to="/workspace" className="btn btn-primary">Start writing <ArrowUpRight size={19}/></Link></section>
    </div>
  );
}
