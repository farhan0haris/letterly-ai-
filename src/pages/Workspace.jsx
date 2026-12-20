import React, { useState, useEffect, useRef } from 'react';
import { useToast } from '../context/ToastContext';
import { useHistory } from '../context/HistoryContext';
import FileUpload from '../components/FileUpload';
import ApiKeyModal from '../components/ApiKeyModal';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, Building2, Briefcase, FileText, CheckCircle2, AlertCircle, 
  ArrowLeft, ArrowRight, Loader2, Copy, Download, RefreshCw, Edit3, Save, Play, Plus, Trash2, Edit
} from 'lucide-react';
import { 
  extractResumeDetails, 
  extractJobRequirements, 
  analyzeAtsMatch, 
  generateAppPackage, 
  refineAppDocument 
} from '../services/groq';
import { WRITING_TONES, STORAGE_KEYS, DEFAULT_API_KEY } from '../utils/constants';
import { getItem, setItem } from '../utils/storage';
import { exportToPDF, exportToDOCX } from '../utils/pdfExport';
import { playButtonSound, playSuccessSound } from '../utils/soundDesign';
import './Workspace.css';

export default function Workspace() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { 
    activeResume, 
    saveResumeProfile, 
    savedResumes, 
    addApplication 
  } = useHistory();

  // Step state
  const [currentStep, setCurrentStep] = useState(1);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');

  // Step 1: Resume Profile State
  const [resumeText, setResumeText] = useState('');
  const [resumeProfile, setResumeProfile] = useState(activeResume || {
    name: '',
    skills: [],
    education: [],
    experience: [],
    projects: [],
    certifications: []
  });

  // Step 2: Job Details State
  const [jobDetails, setJobDetails] = useState({
    companyName: '',
    position: '',
    jobDescription: '',
    tone: 'professional',
    experienceLevel: 'Mid Level',
    length: 'standard'
  });
  const [jobUrl, setJobUrl] = useState('');
  const [isScraping, setIsScraping] = useState(false);
  const [parsedJobRequirements, setParsedJobRequirements] = useState(null);

  // Step 3: ATS Match State
  const [atsAnalysis, setAtsAnalysis] = useState(null);

  // Step 4: Documents State
  const [generatedDocs, setGeneratedDocs] = useState(null);
  const [activeDocTab, setActiveDocTab] = useState('coverLetter');
  const [editedDocs, setEditedDocs] = useState({});
  const [pdfTemplate, setPdfTemplate] = useState('modern');

  // Step 5: Tracker Setup
  const [appStatus, setAppStatus] = useState('Applied');
  const [appNotes, setAppNotes] = useState('');

  // Sync active resume if it changes elsewhere
  useEffect(() => {
    if (activeResume && !resumeProfile.name) {
      setResumeProfile(activeResume);
    }
  }, [activeResume]);

  const getApiKey = () => {
    return getItem(STORAGE_KEYS.API_KEY) || DEFAULT_API_KEY;
  };

  // --- STEP 1 HANDLERS (Resume Parsing) ---
  const handleResumeFileSelect = async (file, extractedText) => {
    playButtonSound();
    setResumeText(extractedText);
    const apiKey = getApiKey();
    if (!apiKey) {
      setShowApiKeyModal(true);
      return;
    }
    
    setLoading(true);
    setLoadingText('Parsing resume layout...');
    try {
      const parsedData = await extractResumeDetails(apiKey, extractedText);
      setResumeProfile(parsedData);
      addToast('Resume structured successfully!', 'success');
    } catch (err) {
      addToast('AI parsing failed. Please fill details manually or try again.', 'warning');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleResumeSave = () => {
    playButtonSound();
    if (!resumeProfile.name || !resumeProfile.skills.length) {
      addToast('Please enter your name and some skills.', 'error');
      return;
    }
    saveResumeProfile(resumeProfile);
    addToast('Resume Profile saved!', 'success');
    setCurrentStep(2);
  };

  // --- STEP 2 HANDLERS (Job Analysis) ---
  const handleScrapeUrl = async () => {
    if (!jobUrl.trim()) return;
    let url;
    try {
      url = new URL(jobUrl.trim());
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) throw new Error('Invalid URL');
    } catch {
      addToast('Enter a public HTTP or HTTPS job posting URL.', 'error');
      return;
    }
    playButtonSound();
    setIsScraping(true);
    try {
      const res = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(url.href)}`);
      if (!res.ok) throw new Error('URL extraction failed');
      const data = await res.json();
      if (data.contents) {
        const text = data.contents.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        setJobDetails(prev => ({ ...prev, jobDescription: text.substring(0, 3500) }));
        addToast('Job description extracted!', 'success');
        setJobUrl('');
      } else {
        throw new Error('No content');
      }
    } catch (err) {
      addToast('Failed to extract job details. Please paste manually.', 'error');
    } finally {
      setIsScraping(false);
    }
  };

  const handleJobAnalyzeNext = async () => {
    playButtonSound();
    if (!jobDetails.companyName.trim() || !jobDetails.position.trim() || !jobDetails.jobDescription.trim()) {
      addToast('Please fill in company, position, and job description.', 'error');
      return;
    }

    const apiKey = getApiKey();
    if (!apiKey) {
      setShowApiKeyModal(true);
      return;
    }

    setLoading(true);
    setLoadingText('Extracting job requirements...');
    try {
      const requirements = await extractJobRequirements(apiKey, jobDetails.jobDescription);
      setParsedJobRequirements(requirements);
      
      setLoadingText('Running ATS Match analysis...');
      const matchData = await analyzeAtsMatch(apiKey, resumeProfile, requirements);
      setAtsAnalysis(matchData);
      
      addToast('Job analysis & ATS check complete!', 'success');
      setCurrentStep(3);
    } catch (err) {
      addToast(err.message || 'Analysis failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  // --- STEP 3 HANDLERS (ATS Review) ---
  const handleAtsNext = async () => {
    playButtonSound();
    const apiKey = getApiKey();
    if (!apiKey) {
      setShowApiKeyModal(true);
      return;
    }

    setLoading(true);
    setLoadingText('Generating workspace application package...');
    try {
      const docs = await generateAppPackage(
        apiKey,
        resumeProfile,
        parsedJobRequirements,
        jobDetails.companyName,
        jobDetails.position,
        jobDetails.tone,
        jobDetails.experienceLevel,
        jobDetails.length
      );
      setGeneratedDocs(docs);
      setEditedDocs(docs); // Clone for local editing
      addToast('Documents generated successfully!', 'success');
      setCurrentStep(4);
      playSuccessSound();
    } catch (err) {
      addToast(err.message || 'Failed to generate package.', 'error');
    } finally {
      setLoading(false);
    }
  };

  // --- STEP 4 HANDLERS (Refinement & Editing) ---
  const handleRefineDoc = async (instruction) => {
    const apiKey = getApiKey();
    if (!apiKey) {
      setShowApiKeyModal(true);
      return;
    }

    const docText = editedDocs[activeDocTab];
    if (!docText) return;

    setLoading(true);
    setLoadingText('Refining document content...');
    try {
      const refinedText = await refineAppDocument(apiKey, docText, instruction);
      setEditedDocs(prev => ({ ...prev, [activeDocTab]: refinedText }));
      addToast('Document updated!', 'success');
    } catch (err) {
      addToast('Refinement failed. Try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyDoc = () => {
    playButtonSound();
    const text = editedDocs[activeDocTab];
    if (!text) return;
    navigator.clipboard.writeText(text)
      .then(() => addToast('Copied to clipboard!', 'success'))
      .catch(() => addToast('Failed to copy', 'error'));
  };

  const handleDownloadDoc = () => {
    playSuccessSound();
    const text = editedDocs[activeDocTab];
    if (!text) return;

    const docLabels = {
      coverLetter: 'Cover Letter',
      shortCoverLetter: 'Short Cover Letter',
      recruiterEmail: 'Recruiter Email',
      applicationEmail: 'Job Application Email',
      linkedinConnection: 'LinkedIn Connection Note',
      linkedinFollowUp: 'LinkedIn Follow-up Note'
    };

    if (activeDocTab.includes('Email') || activeDocTab.includes('linkedin')) {
      exportToDOCX(text, jobDetails.companyName, jobDetails.position, docLabels[activeDocTab]);
      addToast('Document downloaded as Word format!', 'success');
    } else {
      exportToPDF(text, jobDetails.companyName, jobDetails.position, pdfTemplate);
      addToast('Document downloaded as PDF!', 'success');
    }
  };

  // --- STEP 5 HANDLERS (Tracking) ---
  const handleAddToTracker = () => {
    playSuccessSound();
    addApplication({
      companyName: jobDetails.companyName,
      hiringPosition: jobDetails.position,
      jobDescription: jobDetails.jobDescription,
      jobAnalysis: parsedJobRequirements,
      atsAnalysis: atsAnalysis,
      documents: editedDocs,
      status: appStatus,
      resumeUsed: resumeProfile,
      notes: appNotes
    });
    addToast('Application saved to tracker!', 'success');
    navigate('/dashboard');
  };

  return (
    <div className="workspace-page">
      <Helmet>
        <title>Application Workspace - Letterly AI</title>
      </Helmet>

      {/* API Key Checker Modal */}
      <ApiKeyModal
        isOpen={showApiKeyModal}
        onClose={() => setShowApiKeyModal(false)}
        onSave={(key) => {
          setItem(STORAGE_KEYS.API_KEY, key.trim());
          setShowApiKeyModal(false);
          addToast('API key saved! Try your action again.', 'success');
        }}
      />

      {/* Global Processing Loader */}
      {loading && (
        <div className="workspace-loader-overlay">
          <div className="loader-box">
            <Loader2 className="spin loader-spinner" size={36} />
            <h3>Processing Application Workspace</h3>
            <p>{loadingText}</p>
          </div>
        </div>
      )}

      <div className="container workspace-container">
        {/* Workspace Stepper */}
        <div className="workspace-stepper">
          {[
            { step: 1, label: 'Resume Profile' },
            { step: 2, label: 'Job Description' },
            { step: 3, label: 'ATS Match' },
            { step: 4, label: 'Generate Package' },
            { step: 5, label: 'Application Track' }
          ].map((s) => (
            <div 
              key={s.step} 
              className={`step-bubble ${currentStep === s.step ? 'active' : ''} ${currentStep > s.step ? 'completed' : ''}`}
              onClick={() => {
                if (currentStep > s.step) {
                  playButtonSound();
                  setCurrentStep(s.step);
                }
              }}
            >
              <div className="step-number">{currentStep > s.step ? '✓' : s.step}</div>
              <div className="step-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* --- STEP 1: RESUME PROFILE --- */}
        {currentStep === 1 && (
          <div className="workspace-card fade-in">
            <h2>Step 1: Setup Your Resume Profile</h2>
            <p className="subtitle">Upload your resume to extract skills, certifications, and experience. You can edit the results below.</p>

            <div className="resume-source-row">
              {resumeText ? (
                <div className="resume-loaded-tile">
                  <div className="loaded-info">
                    <FileText size={24} style={{ color: 'var(--color-accent)' }} />
                    <div>
                      <strong>Resume Loaded</strong>
                      <p>{resumeProfile.name || 'Extracted Profile'}</p>
                    </div>
                  </div>
                  <button className="btn btn-outline btn-sm text-danger" onClick={() => { playButtonSound(); setResumeText(''); setResumeProfile({ name: '', skills: [], education: [], experience: [], projects: [], certifications: [] }); }}>
                    Remove
                  </button>
                </div>
              ) : (
                <div className="upload-side">
                  <label className="section-subtitle-label">Upload New Resume</label>
                  <FileUpload onFileSelect={handleResumeFileSelect} />
                </div>
              )}

              {savedResumes.length > 0 && (
                <div className="saved-resumes-side">
                  <label className="section-subtitle-label">Load Saved Profile</label>
                  <div className="saved-resumes-list">
                    {savedResumes.map((p) => (
                      <div 
                        key={p.id} 
                        className={`saved-profile-tile ${resumeProfile.id === p.id ? 'active' : ''}`}
                        onClick={() => { playButtonSound(); setResumeProfile(p); }}
                      >
                        <strong>{p.name}</strong>
                        <span>{p.skills?.slice(0, 3).join(', ')}...</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Editable Profile Area */}
            <div className="editable-profile-form">
              <h3>Review Extracted Profile</h3>
              <div className="input-group">
                <label>Name</label>
                <input 
                  type="text" 
                  value={resumeProfile.name || ''} 
                  onChange={(e) => setResumeProfile(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Sarah Johnson" 
                />
              </div>

              <div className="input-group">
                <label>Skills (comma separated)</label>
                <input 
                  type="text" 
                  value={resumeProfile.skills?.join(', ') || ''} 
                  onChange={(e) => setResumeProfile(p => ({ ...p, skills: e.target.value.split(',').map(s => s.trim()) }))}
                  placeholder="e.g. React, JavaScript, SQL" 
                />
              </div>

              <div className="form-double-col">
                <div className="form-column">
                  <label className="sub-header-label">Work Experience</label>
                  {resumeProfile.experience?.map((exp, idx) => (
                    <div key={idx} className="nested-item-card">
                      <input 
                        type="text" 
                        value={exp.role || ''} 
                        onChange={(e) => {
                          const newExp = [...resumeProfile.experience];
                          newExp[idx].role = e.target.value;
                          setResumeProfile(p => ({ ...p, experience: newExp }));
                        }}
                        placeholder="Job Title"
                      />
                      <input 
                        type="text" 
                        value={exp.company || ''} 
                        onChange={(e) => {
                          const newExp = [...resumeProfile.experience];
                          newExp[idx].company = e.target.value;
                          setResumeProfile(p => ({ ...p, experience: newExp }));
                        }}
                        placeholder="Company"
                      />
                      <input 
                        type="text" 
                        value={exp.duration || ''} 
                        onChange={(e) => {
                          const newExp = [...resumeProfile.experience];
                          newExp[idx].duration = e.target.value;
                          setResumeProfile(p => ({ ...p, experience: newExp }));
                        }}
                        placeholder="Duration"
                      />
                      <textarea 
                        value={exp.description || ''} 
                        onChange={(e) => {
                          const newExp = [...resumeProfile.experience];
                          newExp[idx].description = e.target.value;
                          setResumeProfile(p => ({ ...p, experience: newExp }));
                        }}
                        placeholder="Responsibilities"
                      />
                    </div>
                  ))}
                  <button 
                    className="btn btn-outline btn-sm mt-2" 
                    onClick={() => setResumeProfile(p => ({ ...p, experience: [...(p.experience || []), { role: '', company: '', duration: '', description: '' }] }))}
                  >
                    <Plus size={14} /> Add Experience
                  </button>
                </div>

                <div className="form-column">
                  <label className="sub-header-label">Education</label>
                  {resumeProfile.education?.map((edu, idx) => (
                    <div key={idx} className="nested-item-card">
                      <input 
                        type="text" 
                        value={edu.degree || ''} 
                        onChange={(e) => {
                          const newEdu = [...resumeProfile.education];
                          newEdu[idx].degree = e.target.value;
                          setResumeProfile(p => ({ ...p, education: newEdu }));
                        }}
                        placeholder="Degree"
                      />
                      <input 
                        type="text" 
                        value={edu.school || ''} 
                        onChange={(e) => {
                          const newEdu = [...resumeProfile.education];
                          newEdu[idx].school = e.target.value;
                          setResumeProfile(p => ({ ...p, education: newEdu }));
                        }}
                        placeholder="School"
                      />
                      <input 
                        type="text" 
                        value={edu.year || ''} 
                        onChange={(e) => {
                          const newEdu = [...resumeProfile.education];
                          newEdu[idx].year = e.target.value;
                          setResumeProfile(p => ({ ...p, education: newEdu }));
                        }}
                        placeholder="Year"
                      />
                    </div>
                  ))}
                  <button 
                    className="btn btn-outline btn-sm mt-2" 
                    onClick={() => setResumeProfile(p => ({ ...p, education: [...(p.education || []), { degree: '', school: '', year: '' }] }))}
                  >
                    <Plus size={14} /> Add Education
                  </button>
                </div>
              </div>
            </div>

            <div className="workspace-footer-ctas">
              <div></div>
              <button className="btn btn-primary" onClick={handleResumeSave}>
                Save Profile & Next <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* --- STEP 2: JOB DESCRIPTION --- */}
        {currentStep === 2 && (
          <div className="workspace-card fade-in">
            <h2>Step 2: Enter Job Application Details</h2>
            <p className="subtitle">Provide the company details and job description you're applying for.</p>

            <div className="form-double-col mt-4">
              <div className="input-group">
                <label><Building2 size={14} /> Company Name *</label>
                <input 
                  type="text" 
                  name="companyName" 
                  value={jobDetails.companyName} 
                  onChange={(e) => setJobDetails(p => ({ ...p, companyName: e.target.value }))}
                  placeholder="e.g. Stripe"
                />
              </div>

              <div className="input-group">
                <label><Briefcase size={14} /> Hiring Position *</label>
                <input 
                  type="text" 
                  name="position" 
                  value={jobDetails.position} 
                  onChange={(e) => setJobDetails(p => ({ ...p, position: e.target.value }))}
                  placeholder="e.g. Product Designer"
                />
              </div>
            </div>

            <div className="input-group">
              <label><FileText size={14} /> Job Posting URL (Optional scraper)</label>
              <div className="url-scraper-row">
                <input 
                  type="url" 
                  placeholder="Paste URL to auto-extract text..." 
                  value={jobUrl}
                  onChange={(e) => setJobUrl(e.target.value)}
                  disabled={isScraping}
                />
                <button 
                  type="button" 
                  className="btn btn-outline" 
                  onClick={handleScrapeUrl}
                  disabled={!jobUrl || isScraping}
                >
                  {isScraping ? <Loader2 size={16} className="spin" /> : 'Scrape'}
                </button>
              </div>
            </div>

            <div className="input-group">
              <label>Job Description *</label>
              <textarea 
                className="job-desc-textarea"
                value={jobDetails.jobDescription} 
                onChange={(e) => setJobDetails(p => ({ ...p, jobDescription: e.target.value }))}
                placeholder="Paste the job requirements description here..."
              />
            </div>

            <div className="form-triple-col">
              <div className="input-group">
                <label>Writing Tone</label>
                <select 
                  value={jobDetails.tone} 
                  onChange={(e) => setJobDetails(p => ({ ...p, tone: e.target.value }))}
                >
                  {WRITING_TONES.map(t => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label>Experience Level</label>
                <select 
                  value={jobDetails.experienceLevel} 
                  onChange={(e) => setJobDetails(p => ({ ...p, experienceLevel: e.target.value }))}
                >
                  <option value="Entry Level">Entry Level</option>
                  <option value="Mid Level">Mid Level</option>
                  <option value="Senior Level">Senior Level</option>
                  <option value="Executive">Executive</option>
                </select>
              </div>

              <div className="input-group">
                <label>Length</label>
                <select 
                  value={jobDetails.length} 
                  onChange={(e) => setJobDetails(p => ({ ...p, length: e.target.value }))}
                >
                  <option value="short">Short (100-150 words)</option>
                  <option value="standard">Standard (250-350 words)</option>
                  <option value="long">Long (400+ words)</option>
                </select>
              </div>
            </div>

            <div className="workspace-footer-ctas">
              <button className="btn btn-outline" onClick={() => setCurrentStep(1)}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="btn btn-primary" onClick={handleJobAnalyzeNext}>
                Analyze & Next <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* --- STEP 3: ATS MATCH DETAILS --- */}
        {currentStep === 3 && atsAnalysis && (
          <div className="workspace-card fade-in">
            <h2>Step 3: ATS Match Analysis</h2>
            <p className="subtitle">We compared your resume details against the job requirements. Note: This is an AI-based estimate.</p>

            <div className="ats-score-display-row">
              <div className="ats-circle-card">
                <div className="ats-match-circle">
                  <span>{atsAnalysis.matchScore}%</span>
                </div>
                <div className="ats-match-text">ATS MATCH SCORE</div>
              </div>

              <div className="ats-details-card">
                <h3>Matched Skills</h3>
                <div className="ats-tags-grid">
                  {atsAnalysis.matchedSkills?.map((skill, i) => (
                    <span key={i} className="ats-tag matched">✓ {skill}</span>
                  ))}
                  {atsAnalysis.matchedSkills?.length === 0 && (
                    <span className="no-matches">No skills matched directly.</span>
                  )}
                </div>

                <h3 className="mt-4">Missing Skills</h3>
                <div className="ats-tags-grid">
                  {atsAnalysis.missingSkills?.map((skill, i) => (
                    <span key={i} className="ats-tag missing">✗ {skill}</span>
                  ))}
                  {atsAnalysis.missingSkills?.length === 0 && (
                    <span className="no-matches">No major skills missing.</span>
                  )}
                </div>
              </div>
            </div>

            <div className="ats-suggestions-block">
              <h3>Suggestions for Improvement</h3>
              <ul>
                {atsAnalysis.suggestions?.map((suggestion, i) => (
                  <li key={i}>{suggestion}</li>
                ))}
              </ul>
            </div>

            <div className="workspace-footer-ctas">
              <button className="btn btn-outline" onClick={() => setCurrentStep(2)}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="btn btn-primary" onClick={handleAtsNext}>
                Generate Application Package <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* --- STEP 4: GENERATED DOCUMENTS PACKAGE --- */}
        {currentStep === 4 && editedDocs && (
          <div className="workspace-card fade-in">
            <h2>Step 4: Review Your Application Package</h2>
            <p className="subtitle">Review, edit, and refine the AI generated documents for this position.</p>

            <div className="workspace-doc-layout">
              {/* Sidebar Tabs */}
              <div className="doc-tabs-sidebar">
                {[
                  { key: 'coverLetter', label: 'Cover Letter' },
                  { key: 'shortCoverLetter', label: 'Short Cover Letter' },
                  { key: 'recruiterEmail', label: 'Recruiter Email' },
                  { key: 'applicationEmail', label: 'Application Email' },
                  { key: 'linkedinConnection', label: 'LinkedIn Connection' },
                  { key: 'linkedinFollowUp', label: 'LinkedIn Follow-up' }
                ].map((tab) => (
                  <button 
                    key={tab.key}
                    className={`doc-tab-button ${activeDocTab === tab.key ? 'active' : ''}`}
                    onClick={() => { playButtonSound(); setActiveDocTab(tab.key); }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Document Editor Area */}
              <div className="doc-editor-main">
                <textarea 
                  className="workspace-text-editor"
                  value={editedDocs[activeDocTab] || ''}
                  onChange={(e) => setEditedDocs(prev => ({ ...prev, [activeDocTab]: e.target.value }))}
                />

                <div className="editor-bottom-bar">
                  <div className="refinement-block">
                    <span>Quick Refine:</span>
                    <button className="btn btn-outline btn-xs" onClick={() => handleRefineDoc('make it shorter')}>Shorter</button>
                    <button className="btn btn-outline btn-xs" onClick={() => handleRefineDoc('make it more professional')}>More Professional</button>
                    <button className="btn btn-outline btn-xs" onClick={() => handleRefineDoc('make it sound more confident')}>More Confident</button>
                    <button className="btn btn-outline btn-xs" onClick={() => handleRefineDoc('make it more natural')}>More Natural</button>
                  </div>

                  <div className="editor-actions">
                    <button className="btn btn-outline btn-sm" onClick={handleCopyDoc} title="Copy Content">
                      <Copy size={16} /> Copy
                    </button>

                    {activeDocTab === 'coverLetter' && (
                      <select 
                        className="workspace-template-select"
                        value={pdfTemplate}
                        onChange={(e) => setPdfTemplate(e.target.value)}
                      >
                        <option value="modern">Modern PDF</option>
                        <option value="minimalist">Minimalist PDF</option>
                        <option value="classic">Classic PDF</option>
                      </select>
                    )}

                    <button className="btn btn-outline btn-sm" onClick={handleDownloadDoc} title="Download File">
                      <Download size={16} /> Download
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="workspace-footer-ctas">
              <button className="btn btn-outline" onClick={() => setCurrentStep(3)}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="btn btn-primary" onClick={() => setCurrentStep(5)}>
                Continue to Tracking <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* --- STEP 5: TRACK APPLICATION --- */}
        {currentStep === 5 && (
          <div className="workspace-card fade-in">
            <h2>Step 5: Add Application to Tracker</h2>
            <p className="subtitle">Save this application profile to your tracking dashboard to log interviews and offers.</p>

            <div className="tracking-setup-form">
              <div className="summary-banner">
                <h3>Application Summary</h3>
                <p><strong>Company:</strong> {jobDetails.companyName}</p>
                <p><strong>Position:</strong> {jobDetails.position}</p>
                <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
              </div>

              <div className="input-group mt-4">
                <label>Set Application Status</label>
                <select value={appStatus} onChange={(e) => setAppStatus(e.target.value)}>
                  <option value="Draft">Draft (Not Sent)</option>
                  <option value="Applied">Applied (Sent)</option>
                  <option value="Assessment">Assessment (Take home / Test)</option>
                  <option value="Interview">Interviewing (Calls scheduled)</option>
                  <option value="Offer">Offer Received</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div className="input-group">
                <label>Private Notes</label>
                <textarea 
                  value={appNotes} 
                  onChange={(e) => setAppNotes(e.target.value)}
                  placeholder="e.g. Referral from Jane, interview scheduled for Friday..."
                />
              </div>
            </div>

            <div className="workspace-footer-ctas">
              <button className="btn btn-outline" onClick={() => setCurrentStep(4)}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="btn btn-primary" onClick={handleAddToTracker}>
                Add to Tracker & Finish <Play size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
