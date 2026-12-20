import FolioArtifact from '../components/FolioArtifact';
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useHistory } from '../context/HistoryContext';
import { useToast } from '../context/ToastContext';
import { exportToPDF, exportToDOCX } from '../utils/pdfExport';
import { Helmet } from 'react-helmet-async';
import { 
  History as HistoryIcon, Search, FileText, X, Copy, Download, 
  Trash2, Eye, FilePlus2, Edit2, CheckCircle2, AlertCircle 
} from 'lucide-react';
import { playButtonSound, playSuccessSound } from '../utils/soundDesign';
import './History.css';

export default function History() {
  const { 
    applications, 
    deleteApplication, 
    duplicateApplication, 
    updateApplication 
  } = useHistory();
  const { addToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApp, setSelectedApp] = useState(null);
  const [activeDocTab, setActiveDocTab] = useState('coverLetter');
  const [isEditingDoc, setIsEditingDoc] = useState(false);
  const [editedDocText, setEditedDocText] = useState('');
  const [pdfTemplate, setPdfTemplate] = useState('modern');

  // Filter history entries
  const filteredApps = useMemo(() => {
    if (!applications) return [];
    if (!searchQuery.trim()) return applications;
    const query = searchQuery.toLowerCase();
    return applications.filter((app) => 
      app.companyName.toLowerCase().includes(query) ||
      app.hiringPosition.toLowerCase().includes(query)
    );
  }, [applications, searchQuery]);

  const handleCopy = (content) => {
    playButtonSound();
    navigator.clipboard.writeText(content);
    addToast('Copied to clipboard!', 'success');
  };

  const handleDelete = (id) => {
    playButtonSound();
    deleteApplication(id);
    addToast('Application deleted successfully', 'success');
  };

  const handleDuplicate = (id) => {
    playButtonSound();
    duplicateApplication(id);
    addToast('Application duplicated successfully', 'success');
  };

  const openAppModal = (app) => {
    playButtonSound();
    setSelectedApp(app);
    setActiveDocTab('coverLetter');
    setEditedDocText(app.documents?.coverLetter || '');
    setIsEditingDoc(false);
  };

  const handleDocTabChange = (tabKey) => {
    playButtonSound();
    setActiveDocTab(tabKey);
    setEditedDocText(selectedApp.documents?.[tabKey] || '');
    setIsEditingDoc(false);
  };

  const handleSaveDocEdit = () => {
    playButtonSound();
    const updatedDocs = { ...selectedApp.documents, [activeDocTab]: editedDocText };
    updateApplication(selectedApp.id, { documents: updatedDocs });
    setSelectedApp(prev => ({ ...prev, documents: updatedDocs }));
    setIsEditingDoc(false);
    addToast('Document changes saved!', 'success');
  };

  const handleDownloadDoc = () => {
    playSuccessSound();
    const docLabels = {
      coverLetter: 'Cover Letter',
      shortCoverLetter: 'Short Cover Letter',
      recruiterEmail: 'Recruiter Email',
      applicationEmail: 'Job Application Email',
      linkedinConnection: 'LinkedIn Connection Note',
      linkedinFollowUp: 'LinkedIn Follow-up Note'
    };

    if (activeDocTab.includes('Email') || activeDocTab.includes('linkedin')) {
      exportToDOCX(editedDocText, selectedApp.companyName, selectedApp.hiringPosition, docLabels[activeDocTab]);
      addToast('Word file downloaded!', 'success');
    } else {
      exportToPDF(editedDocText, selectedApp.companyName, selectedApp.hiringPosition, pdfTemplate);
      addToast('PDF downloaded!', 'success');
    }
  };

  return (
    <div className="history-page">
      <Helmet>
        <title>Your Application History - Letterly AI</title>
        <meta name="description" content="Manage and view past generated cover letters and application materials." />
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="history-container">
        <div className="history-header folio-route-header">
          <div>
            <span className="editorial-kicker">03 / DOCUMENT ARCHIVE</span><h1 className="page-title">The archive.</h1><span className="archive-counter">{applications ? applications.length : 0} saved applications</span>
            <p className="page-subtitle">Track, view, and refine all previously generated application packages.</p>
          </div><FolioArtifact variant="archive"/><Link to="/workspace" className="btn btn-primary">New application</Link>
        </div>

        {applications && applications.length > 0 ? (
          <>
            <div className="search-container">
              <Search className="search-icon" size={20} />
              <input 
                type="text" 
                placeholder="Search by company or position..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>

            {filteredApps.length > 0 ? (
              <div className="history-table-wrapper">
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Role</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Doc Type</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredApps.map((app) => (
                      <tr key={app.id}>
                        <td><strong>{app.companyName}</strong></td>
                        <td>{app.hiringPosition}</td>
                        <td>{new Date(app.date).toLocaleDateString()}</td>
                        <td>
                          <span className={`status-pill status-${app.status.toLowerCase()}`}>
                            {app.status}
                          </span>
                        </td>
                        <td>
                          <span className="doc-type-badge">Package</span>
                        </td>
                        <td>
                          <div className="history-actions">
                            <button 
                              className="btn btn-outline btn-xs"
                              onClick={() => openAppModal(app)}
                              title="View Generated Docs"
                            >
                              <Eye size={12} /> View
                            </button>
                            <button 
                              className="btn btn-outline btn-xs"
                              onClick={() => handleDuplicate(app.id)}
                              title="Duplicate Application"
                            >
                              <FilePlus2 size={12} /> Duplicate
                            </button>
                            <button 
                              className="btn btn-outline btn-xs text-danger"
                              onClick={() => handleDelete(app.id)}
                              title="Delete Entry"
                            >
                              <Trash2 size={12} /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-search-state">
                <p>No applications match "{searchQuery}"</p>
              </div>
            )}
          </>
        ) : (
          <div className="history-empty-state">
            <FileText size={48} className="empty-icon" />
            <h2>No applications yet.</h2>
            <p>Your generated applications will appear here.</p>
            <Link to="/workspace" className="btn btn-primary mt-4">Get Started</Link>
          </div>
        )}
      </div>

      {/* --- DETAIL VIEWER MODAL --- */}
      {selectedApp && (
        <div className="modal-overlay" onClick={() => { playButtonSound(); setSelectedApp(null); }}>
          <div className="modal-content full-view-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedApp.companyName} - {selectedApp.hiringPosition}</h2>
              <button className="close-btn" onClick={() => { playButtonSound(); setSelectedApp(null); }}>
                <X size={22} />
              </button>
            </div>

            <div className="modal-body doc-modal-body">
              <div className="modal-doc-tabs">
                {[
                  { key: 'coverLetter', label: 'Cover Letter' },
                  { key: 'shortCoverLetter', label: 'Short Letter' },
                  { key: 'recruiterEmail', label: 'Recruiter Email' },
                  { key: 'applicationEmail', label: 'App Email' },
                  { key: 'linkedinConnection', label: 'LinkedIn Connect' },
                  { key: 'linkedinFollowUp', label: 'LinkedIn Follow-up' }
                ].map(t => (
                  <button 
                    key={t.key}
                    className={`modal-doc-tab-btn ${activeDocTab === t.key ? 'active' : ''}`}
                    onClick={() => handleDocTabChange(t.key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="modal-editor-container">
                {isEditingDoc ? (
                  <textarea 
                    className="modal-textarea"
                    value={editedDocText}
                    onChange={(e) => setEditedDocText(e.target.value)}
                  />
                ) : (
                  <div className="modal-viewer">
                    {editedDocText || <span className="empty-text">No document content available.</span>}
                  </div>
                )}

                <div className="modal-editor-footer">
                  <div className="footer-left-buttons">
                    {isEditingDoc ? (
                      <button className="btn btn-primary btn-sm" onClick={handleSaveDocEdit}>
                        Save Changes
                      </button>
                    ) : (
                      <button className="btn btn-outline btn-sm" onClick={() => { playButtonSound(); setIsEditingDoc(true); }}>
                        <Edit2 size={14} /> Edit Text
                      </button>
                    )}
                  </div>

                  <div className="footer-right-buttons">
                    <button className="btn btn-outline btn-sm" onClick={() => handleCopy(editedDocText)}>
                      <Copy size={14} /> Copy
                    </button>

                    {activeDocTab === 'coverLetter' && (
                      <select 
                        className="modal-template-select"
                        value={pdfTemplate}
                        onChange={(e) => setPdfTemplate(e.target.value)}
                      >
                        <option value="modern">Modern PDF</option>
                        <option value="minimalist">Minimalist PDF</option>
                        <option value="classic">Classic PDF</option>
                      </select>
                    )}

                    <button className="btn btn-outline btn-sm" onClick={handleDownloadDoc}>
                      <Download size={14} /> Download
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
