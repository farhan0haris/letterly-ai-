import React, { useState, useEffect, useRef } from 'react';
import { useToast } from '../context/ToastContext';
import { useHistory } from '../context/HistoryContext';
import FileUpload from '../components/FileUpload';
import CoverLetterResult from '../components/CoverLetterResult';
import ApiKeyModal from '../components/ApiKeyModal';
import { generateCoverLetter } from '../services/gemini';
import { WRITING_TONES, STORAGE_KEYS, DEFAULT_API_KEY } from '../utils/constants';
import { getItem, setItem, removeItem } from '../utils/storage';
import { Helmet } from 'react-helmet-async';
import { 
  Sparkles, Building2, Briefcase, FileText, MessageSquare, Loader2, 
  ArrowLeft, ArrowRight, Trash2, CheckCircle2, Link as LinkIcon, Compass, FileType
} from 'lucide-react';
import { playButtonSound, playSuccessSound } from '../utils/soundDesign';
import './Generator.css';

export default function Generator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    companyName: '',
    hiringPosition: '',
    jobDescription: '',
    tone: 'professional',
    experienceLevel: 'Mid Level',
    length: 'standard'
  });
  const [resumeText, setResumeText] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [generationTime, setGenerationTime] = useState(null);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [jobUrl, setJobUrl] = useState('');
  const [isScraping, setIsScraping] = useState(false);
  const [loadingText, setLoadingText] = useState('Reading your resume...');

  const { addToast } = useToast();
  const { addToHistory } = useHistory();

  const saveTimeoutRef = useRef(null);

  useEffect(() => {
    const saved = getItem(STORAGE_KEYS.FORM_DATA);
    if (saved) {
      setFormData(prev => ({ ...prev, ...saved }));
    }
  }, []);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    const newData = { ...formData, [name]: value };
    setFormData(newData);

    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      setItem(STORAGE_KEYS.FORM_DATA, newData);
    }, 500);
  };

  const handleFileSelect = (file, extractedText) => {
    playButtonSound();
    setResumeFile(file);
    setResumeText(extractedText);
    addToast('Resume uploaded and read successfully!', 'success');
  };

  const handleRemoveFile = () => {
    playButtonSound();
    setResumeFile(null);
    setResumeText('');
    addToast('Resume removed.', 'info');
  };

  const clearForm = () => {
    playButtonSound();
    setFormData({
      companyName: '',
      hiringPosition: '',
      jobDescription: '',
      tone: 'professional',
      experienceLevel: 'Mid Level',
      length: 'standard'
    });
    setResumeText('');
    setResumeFile(null);
    setResult(null);
    setGenerationTime(null);
    setCurrentStep(1);
    removeItem(STORAGE_KEYS.FORM_DATA);
    addToast('Form cleared', 'info');
  };

  const handleScrapeUrl = async () => {
    if (!jobUrl) return;
    playButtonSound();
    setIsScraping(true);
    try {
      const res = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(jobUrl)}`);
      const data = await res.json();
      if (data.contents) {
        const text = data.contents.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        setFormData(prev => ({ ...prev, jobDescription: text.substring(0, 3500) }));
        addToast('Job description text extracted successfully!', 'success');
        setJobUrl('');
      } else {
        throw new Error('No content received');
      }
    } catch (err) {
      addToast('Failed to scrape URL. Please copy and paste manually.', 'error');
    } finally {
      setIsScraping(false);
    }
  };

  // Sequential AI stages loader
  useEffect(() => {
    let interval;
    if (isGenerating) {
      const phrases = [
        'Reading your resume...',
        'Analyzing the job description...',
        'Matching relevant experience...',
        'Writing your application...',
        'Polishing the final result...'
      ];
      let i = 0;
      setLoadingText(phrases[0]);
      interval = setInterval(() => {
        if (i < phrases.length - 1) {
          i++;
          setLoadingText(phrases[i]);
        }
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleGenerate = async () => {
    if (!resumeText) {
      addToast('Please upload your resume in Step 2.', 'error');
      setCurrentStep(2);
      return;
    }
    if (!formData.companyName.trim() || !formData.hiringPosition.trim()) {
      addToast('Please enter company and position in Step 1.', 'error');
      setCurrentStep(1);
      return;
    }
    if (!formData.jobDescription.trim()) {
      addToast('Please enter the job description in Step 3.', 'error');
      setCurrentStep(3);
      return;
    }

    const apiKey = getItem(STORAGE_KEYS.API_KEY) || DEFAULT_API_KEY;
    if (!apiKey) {
      setShowApiKeyModal(true);
      return;
    }

    setIsGenerating(true);
    playButtonSound();
    setResult(null);
    setGenerationTime(null);

    try {
      const startTime = Date.now();
      const responseObj = await generateCoverLetter(
        apiKey,
        resumeText,
        formData.jobDescription,
        formData.companyName,
        formData.hiringPosition,
        formData.tone
      );

      const timeElapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      setResult(responseObj);
      setGenerationTime(`${timeElapsed}s`);
      playSuccessSound();

      addToHistory({
        company: formData.companyName,
        position: formData.hiringPosition,
        content: responseObj.coverLetter,
        tone: formData.tone,
        generationTime: `${timeElapsed}s`,
        date: new Date().toISOString()
      });

      addToast('Cover letter generated!', 'success');
    } catch (error) {
      addToast(error.message || 'Unable to generate cover letter.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNextStep = () => {
    playButtonSound();
    if (currentStep === 1 && (!formData.companyName.trim() || !formData.hiringPosition.trim())) {
      addToast('Please fill in company name and position.', 'warning');
      return;
    }
    if (currentStep === 2 && !resumeText) {
      addToast('Please upload your resume file.', 'warning');
      return;
    }
    if (currentStep === 3 && !formData.jobDescription.trim()) {
      addToast('Please paste the job description.', 'warning');
      return;
    }
    setCurrentStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    playButtonSound();
    setCurrentStep(prev => prev - 1);
  };

  return (
    <div className="generator-page">
      <Helmet>
        <title>AI Cover Letter Generator - Letterly AI</title>
        <meta name="description" content="Generate custom cover letters step-by-step using modern career AI tooling." />
      </Helmet>

      <ApiKeyModal
        isOpen={showApiKeyModal}
        onClose={() => setShowApiKeyModal(false)}
        onSave={(key) => {
          setItem(STORAGE_KEYS.API_KEY, key.trim());
          setShowApiKeyModal(false);
          addToast('API key saved! Press generate again.', 'success');
        }}
      />

      {isGenerating && (
        <div className="workspace-loader-overlay">
          <div className="loader-box">
            <Loader2 className="spin loader-spinner" size={36} />
            <h3>Generating Cover Letter</h3>
            <p>{loadingText}</p>
          </div>
        </div>
      )}

      <div className="generator-container">
        <div className="generator-header">
          <h1>Cover Letter Generator</h1>
          <p>Create a highly targeted cover letter tailored to your specific role in 5 simple steps.</p>
        </div>

        {/* 5-Step Generator Stepper */}
        {!result && (
          <div className="generator-stepper">
            {[
              { num: 1, label: 'Job Info' },
              { num: 2, label: 'Resume' },
              { num: 3, label: 'Job Description' },
              { num: 4, label: 'Preferences' },
              { num: 5, label: 'Generate' }
            ].map(s => (
              <div 
                key={s.num} 
                className={`gen-step-bubble ${currentStep === s.num ? 'active' : ''} ${currentStep > s.num ? 'completed' : ''}`}
                onClick={() => {
                  if (currentStep > s.num) {
                    playButtonSound();
                    setCurrentStep(s.num);
                  }
                }}
              >
                <div className="gen-step-number">{currentStep > s.num ? '✓' : s.num}</div>
                <span className="gen-step-label">{s.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Render Results Panel directly if generated */}
        {result ? (
          <div className="generator-results-wrapper fade-in">
            <div className="results-actions-top">
              <button className="btn btn-outline btn-sm" onClick={clearForm}>
                <RotateCcw size={14} style={{ marginRight: '6px' }} /> Start New Letter
              </button>
            </div>
            <CoverLetterResult 
              result={result} 
              companyName={formData.companyName} 
              hiringPosition={formData.hiringPosition}
              generationTime={generationTime} 
            />
          </div>
        ) : (
          <div className="generator-form-card fade-in">
            {/* STEP 1: JOB INFORMATION */}
            {currentStep === 1 && (
              <div className="step-content">
                <h2>Step 1: Enter Company & Role</h2>
                <p className="step-desc">Tell us where you are applying so we can personalize the headers.</p>
                
                <div className="input-group">
                  <label><Building2 size={16} /> Company Name *</label>
                  <input 
                    type="text" 
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleFormChange}
                    placeholder="e.g. Stripe"
                  />
                </div>

                <div className="input-group">
                  <label><Briefcase size={16} /> Target Position *</label>
                  <input 
                    type="text" 
                    name="hiringPosition"
                    value={formData.hiringPosition}
                    onChange={handleFormChange}
                    placeholder="e.g. Frontend Engineer"
                  />
                </div>
              </div>
            )}

            {/* STEP 2: RESUME UPLOAD */}
            {currentStep === 2 && (
              <div className="step-content">
                <h2>Step 2: Upload Your Resume</h2>
                <p className="step-desc">Upload your PDF or Word resume. We will extract details locally.</p>

                {resumeFile ? (
                  <div className="uploaded-file-details">
                    <div className="file-info-row">
                      <div className="file-icon-box"><FileType size={24} /></div>
                      <div className="file-text-meta">
                        <strong>{resumeFile.name}</strong>
                        <span>{(resumeFile.size / 1024).toFixed(1)} KB • {resumeFile.type || 'Plain Text'}</span>
                      </div>
                      <div className="success-badge"><CheckCircle2 size={14} /> Uploaded</div>
                    </div>
                    <button className="btn btn-outline btn-sm text-danger mt-2" onClick={handleRemoveFile}>
                      <Trash2 size={14} /> Remove File
                    </button>
                  </div>
                ) : (
                  <FileUpload onFileSelect={handleFileSelect} />
                )}
              </div>
            )}

            {/* STEP 3: JOB DESCRIPTION */}
            {currentStep === 3 && (
              <div className="step-content">
                <h2>Step 3: Paste the Job Description</h2>
                <p className="step-desc">Paste the job posting requirements or auto-extract it via URL.</p>

                <div className="input-group">
                  <label><LinkIcon size={14} /> Job Posting URL (Optional)</label>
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
                    value={formData.jobDescription}
                    onChange={handleFormChange}
                    name="jobDescription"
                    placeholder="Paste the job requirements description here..."
                    style={{ height: '220px' }}
                  />
                </div>
              </div>
            )}

            {/* STEP 4: PREFERENCES */}
            {currentStep === 4 && (
              <div className="step-content">
                <h2>Step 4: Writing Preferences</h2>
                <p className="step-desc">Fine-tune the tone and constraints for your cover letter.</p>

                <div className="input-group">
                  <label><MessageSquare size={16} /> Writing Tone</label>
                  <select name="tone" value={formData.tone} onChange={handleFormChange}>
                    {WRITING_TONES.map(t => (
                      <option key={t.value} value={t.value}>{t.label} — {t.description}</option>
                    ))}
                  </select>
                </div>

                <div className="form-double-col mt-4">
                  <div className="input-group">
                    <label>Experience Level</label>
                    <select name="experienceLevel" value={formData.experienceLevel} onChange={handleFormChange}>
                      <option value="Entry Level">Entry Level (0-2 years)</option>
                      <option value="Mid Level">Mid Level (3-5 years)</option>
                      <option value="Senior Level">Senior Level (6+ years)</option>
                      <option value="Executive">Executive</option>
                    </select>
                  </div>

                  <div className="input-group">
                    <label>Length</label>
                    <select name="length" value={formData.length} onChange={handleFormChange}>
                      <option value="short">Short (~150 words)</option>
                      <option value="standard">Standard (~300 words)</option>
                      <option value="long">Long (~450+ words)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: REVIEW & GENERATE */}
            {currentStep === 5 && (
              <div className="step-content">
                <h2>Step 5: Review & Generate</h2>
                <p className="step-desc">Verify your setup and trigger the AI generation.</p>

                <div className="summary-banner">
                  <h3>Configuration Summary</h3>
                  <p><strong>Company:</strong> {formData.companyName || 'Not Set'}</p>
                  <p><strong>Position:</strong> {formData.hiringPosition || 'Not Set'}</p>
                  <p><strong>Resume:</strong> {resumeFile ? resumeFile.name : 'No file uploaded'}</p>
                  <p><strong>Tone:</strong> {formData.tone}</p>
                  <p><strong>Experience Level:</strong> {formData.experienceLevel}</p>
                  <p><strong>Length:</strong> {formData.length}</p>
                </div>
              </div>
            )}

            {/* Navigation footer buttons */}
            <div className="generator-footer-ctas">
              {currentStep > 1 ? (
                <button className="btn btn-outline" onClick={handlePrevStep}>
                  <ArrowLeft size={16} /> Back
                </button>
              ) : (
                <button className="btn btn-outline" onClick={clearForm}>
                  Reset
                </button>
              )}

              {currentStep < 5 ? (
                <button className="btn btn-primary" onClick={handleNextStep}>
                  Next Step <ArrowRight size={16} />
                </button>
              ) : (
                <button className="btn btn-primary" onClick={handleGenerate}>
                  Generate Cover Letter <Sparkles size={16} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
