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
      <section className="edition-hero container">
        <div className="edition-topline"><span>LETTERLY / APPLICATION STUDIO</span><span>EST. 2026 · ISSUE 01</span></div>
        <div className="edition-grid">
          <div className="edition-copy">
            <p className="editorial-kicker"><span className="edition-dot" /> THE ART OF APPLYING</p>
            <h1>Good work.<br/>Better <em>words.</em></h1>
            <p className="edition-lede">Your experience deserves more than a template. Turn what you have done into an application that sounds like you.</p>
            <div className="edition-actions"><Link to="/workspace" className="btn btn-primary">Start an application <ArrowUpRight size={19}/></Link><a href="#how-it-works" className="edition-text-link">Explore the process <ArrowRight size={15}/></a></div>
            <p className="edition-note">No visitor API key required · Edit every word · Save locally</p>
          </div>
          <div className="edition-art" aria-label="Illustrative application document preview">
            <span className="art-caption">FIG. 01 — FROM EXPERIENCE TO EXPRESSION</span>
            <div className="paper-back" aria-hidden="true"/>
            <article className="letter-paper">
              <div className="paper-top"><span>APPLICATION / DRAFT</span><FileText size={19}/></div>
              <div className="paper-rule"/>
              <p className="paper-name">Dear hiring team,</p>
              <p>Great work begins with curiosity, care, and the willingness to make things better.</p>
              <p>My experience brings together <mark>technical thinking</mark> and a genuine interest in the people who use what we build.</p>
              <div className="paper-lines" aria-hidden="true"><i/><i/><i/></div>
              <p className="paper-signature">Your next chapter.</p>
              <div className="paper-bottom">LETTERLY STUDIO <span>01 / 06</span></div>
            </article>
            <div className="art-note"><Check size={16}/><span>Thoughtfully tailored.<br/><strong>Always yours to edit.</strong></span></div>
          </div>
        </div>
        <div className="edition-footline"><span>RESUME INTELLIGENCE</span><span>ROLE ALIGNMENT</span><span>APPLICATION WRITING</span><span>CAREER TRACKING</span></div>
      </section>
      <section id="how-it-works" className="edition-section container">
        <div className="edition-section-intro"><span className="editorial-kicker">01 / THE PROCESS</span><h2>From first draft<br/>to <em>next chapter.</em></h2><p>One connected process, from understanding your experience to keeping track of the opportunities that matter.</p></div>
        <div className="chapter-list">{chapters.map(([num,title,description]) => <article className="chapter-row" key={num}><span className="chapter-num">{num}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight size={19} aria-hidden="true"/></article>)}</div>
      </section>
      <section className="edition-feature container"><div className="feature-editorial-panel"><span className="editorial-kicker">02 / THE WRITING ROOM</span><h2>One role.<br/><em>Six ways to connect.</em></h2><p>Not just a cover letter. Build a complete application package, with the flexibility to make each document your own.</p><Link to="/workspace" className="btn btn-primary">Open the studio <ArrowUpRight size={18}/></Link></div><div className="document-index">{['Cover letter','Short cover letter','Recruiter email','Application email','LinkedIn connection note','LinkedIn follow-up'].map((label,i)=><div key={label}><span>{String(i+1).padStart(2,'0')}</span><FileText size={19}/><strong>{label}</strong></div>)}</div></section>
      <section className="edition-section edition-faq container"><div className="edition-section-intro"><span className="editorial-kicker">03 / THE DETAILS</span><h2>Good to know.</h2><p>A few things before you begin.</p></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button type="button" className="faq-question-btn" aria-expanded={openFaq===i} aria-controls={'question-'+i} onClick={()=>setOpenFaq(openFaq===i?null:i)}>{q}<ChevronDown size={18}/></button><p id={'question-'+i} hidden={openFaq!==i} className="edition-answer">{a}</p></div>)}</div></section>
      <section className="edition-end container"><span className="editorial-kicker">THE NEXT PAGE IS YOURS.</span><h2>Make your<br/><em>next move.</em></h2><Link to="/workspace" className="btn btn-primary">Start writing <ArrowUpRight size={19}/></Link></section>
    </div>
  );
}
