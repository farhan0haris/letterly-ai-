import FolioArtifact from '../components/FolioArtifact';
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useHistory } from '../context/HistoryContext';
import { useToast } from '../context/ToastContext';
import { getItem, setItem, removeItem } from '../utils/storage';
import { STORAGE_KEYS, WRITING_TONES } from '../utils/constants';
import { Sun, Moon, Monitor, Trash2, Download, User, Sliders, Info, Shield, Scale } from 'lucide-react';
import './Settings.css';

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { clearAllData } = useHistory();
  const { addToast } = useToast();

  // Account
  const [name, setName] = useState(() => getItem('letterly-user-name') || '');
  const [email, setEmail] = useState(() => getItem('letterly-user-email') || '');

  // Preferences
  const [defaultTone, setDefaultTone] = useState(() => getItem('letterly-default-tone') || 'professional');
  const [defaultLength, setDefaultLength] = useState(() => getItem('letterly-default-length') || 'standard');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleSaveAccount = () => {
    setItem('letterly-user-name', name.trim());
    setItem('letterly-user-email', email.trim());
    addToast('Account details saved', 'success');
  };

  const handleSavePreferences = () => {
    setItem('letterly-default-tone', defaultTone);
    setItem('letterly-default-length', defaultLength);
    addToast('Preferences saved', 'success');
  };

  const handleExportData = () => {
    const data = {
      name: getItem('letterly-user-name'),
      email: getItem('letterly-user-email'),
      history: getItem(STORAGE_KEYS.HISTORY, []),
      applications: getItem('letterly-applications', []),
      resumes: getItem('letterly-resumes', []),
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `letterly-ai-settings-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Data exported successfully', 'success');
  };

  const handleClearAll = () => {
    clearAllData();
    removeItem('letterly-user-name');
    removeItem('letterly-user-email');
    removeItem('letterly-applications');
    removeItem('letterly-resumes');
    removeItem('letterly-active-resume');
    removeItem(STORAGE_KEYS.FORM_DATA);
    removeItem(STORAGE_KEYS.API_KEY);
    setName('');
    setEmail('');
    setShowClearConfirm(false);
    addToast('All local data deleted successfully', 'success');
  };

  return (
    <div className="settings-page fade-in">
      <Helmet>
        <title>Settings — Letterly AI</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="settings-container">
        <header className="folio-route-header settings-masthead"><div><span className="editorial-kicker">04 / PERSONAL CONTROLS</span><h1 className="page-title">Make it yours.</h1><p className="page-subtitle">Configure and manage your local letter workspace settings.</p></div><FolioArtifact variant="settings"/></header>

        {/* ACCOUNT */}
        <section className="settings-section">
          <h2 className="settings-heading"><User size={16} /> ACCOUNT</h2>
          <div className="settings-form">
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sarah Johnson"
              />
            </div>
            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sarah@example.com"
              />
            </div>
            <button className="btn btn-primary btn-sm" onClick={handleSaveAccount}>
              Save Account
            </button>
          </div>
        </section>

        {/* APPEARANCE */}
        <section className="settings-section">
          <h2 className="settings-heading"><Sun size={16} /> APPEARANCE</h2>
          <div className="theme-options">
            <button
              className={`theme-option ${theme === 'light' ? 'active' : ''}`}
              onClick={() => setTheme('light')}
            >
              <Sun size={14} /> Light
            </button>
            <button
              className={`theme-option ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => setTheme('dark')}
            >
              <Moon size={14} /> Dark
            </button>
            <button
              className={`theme-option ${theme === 'system' ? 'active' : ''}`}
              onClick={() => setTheme('system')}
            >
              <Monitor size={14} /> System
            </button>
          </div>
        </section>

        {/* APPLICATION PREFERENCES */}
        <section className="settings-section">
          <h2 className="settings-heading"><Sliders size={16} /> APPLICATION</h2>
          <div className="settings-form">
            <div className="input-group">
              <label>Default Writing Tone</label>
              <select value={defaultTone} onChange={(e) => setDefaultTone(e.target.value)}>
                {WRITING_TONES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label} — {t.description}</option>
                ))}
              </select>
            </div>
            <div className="input-group">
              <label>Default Document Length</label>
              <select value={defaultLength} onChange={(e) => setDefaultLength(e.target.value)}>
                <option value="short">Short (~150 words)</option>
                <option value="standard">Standard (~300 words)</option>
                <option value="long">Long (~450+ words)</option>
              </select>
            </div>
            <button className="btn btn-primary btn-sm" onClick={handleSavePreferences}>
              Save Preferences
            </button>
          </div>
        </section>

        {/* DATA & PRIVACY */}
        <section className="settings-section">
          <h2 className="settings-heading"><Shield size={16} /> DATA</h2>
          <p className="settings-desc">
            Saved data is kept in your browser. Relevant content is sent to Groq for AI processing.
          </p>
          <div className="settings-actions">
            <button className="btn btn-outline btn-sm" onClick={handleExportData}>
              <Download size={12} /> Export Data
            </button>
            {!showClearConfirm ? (
              <button className="btn btn-outline btn-sm text-danger" onClick={() => setShowClearConfirm(true)}>
                <Trash2 size={12} /> Clear History & Data
              </button>
            ) : (
              <div className="confirm-clear">
                <span>This will permanently delete all cached files, settings, applications, and documents.</span>
                <div className="confirm-btns">
                  <button className="btn btn-sm text-danger" onClick={handleClearAll}>
                    Yes, Delete Data
                  </button>
                  <button className="btn btn-outline btn-sm" onClick={() => setShowClearConfirm(false)}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* LEGAL */}
        <section className="settings-section">
          <h2 className="settings-heading"><Scale size={16} /> LEGAL</h2>
          <div className="about-links" style={{ gap: '24px' }}>
            <Link to="/privacy" className="btn btn-outline btn-sm">Privacy Policy</Link>
            <Link to="/terms" className="btn btn-outline btn-sm">Terms & Conditions</Link>
          </div>
        </section>

        {/* ABOUT */}
        <section className="settings-section">
          <h2 className="settings-heading"><Info size={16} /> ABOUT</h2>
          <div className="about-info-grid">
            <div className="about-info-row">
              <span>Version</span><span>1.0.0</span>
            </div>
            <div className="about-info-row">
              <span>Contact</span><span>farhanharis100@gmail.com</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
