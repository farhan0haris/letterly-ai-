import FolioArtifact from '../components/FolioArtifact';
import React, { useState, useMemo } from 'react';
import { useHistory } from '../context/HistoryContext';
import { useToast } from '../context/ToastContext';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  Plus, Kanban, List, Search, Calendar, FileText, ChevronRight, 
  Trash2, Copy, FilePlus2, Eye, Mail, Edit2, CheckCircle2, AlertCircle, X, Download
} from 'lucide-react';
import { playButtonSound, playSuccessSound } from '../utils/soundDesign';
import { exportToPDF, exportToDOCX } from '../utils/pdfExport';
import './Dashboard.css';

export default function Dashboard() {
  const { 
    applications, 
    updateApplication, 
    deleteApplication, 
    duplicateApplication 
  } = useHistory();
  const { addToast } = useToast();

  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'list'
  const [searchQuery, setSearchQuery] = useState('');
  const [activeApp, setActiveApp] = useState(null); // Selected app for document viewer modal
  const [activeDocTab, setActiveDocTab] = useState('coverLetter');
  const [isEditingDoc, setIsEditingDoc] = useState(false);
  const [editedDocText, setEditedDocText] = useState('');
  const [pdfTemplate, setPdfTemplate] = useState('modern');

  // Statistics calculations
  const stats = useMemo(() => {
    const total = applications.length;
    const now = new Date();
    const thisMonthApps = applications.filter((app) => {
      const appDate = new Date(app.date);
      return appDate.getMonth() === now.getMonth() && appDate.getFullYear() === now.getFullYear();
    }).length;
    
    const interviews = applications.filter((app) => app.status === 'Interview').length;
    
    // Response rate: percentage of apps that moved beyond Draft/Applied
    const responsesCount = applications.filter((app) => 
      ['Assessment', 'Interview', 'Offer', 'Rejected'].includes(app.status)
    ).length;
    const responseRate = total > 0 ? Math.round((responsesCount / total) * 100) : 0;

    return { total, thisMonthApps, interviews, responseRate };
  }, [applications]);

  // Kanban Columns
  const kanbanColumns = [
    { id: 'Draft', title: 'Draft', color: 'gray' },
    { id: 'Applied', title: 'Applied', color: 'blue' },
    { id: 'Assessment', title: 'Assessment', color: 'orange' },
    { id: 'Interview', title: 'Interview', color: 'purple' },
    { id: 'Offer', title: 'Offer', color: 'green' },
    { id: 'Rejected', title: 'Rejected', color: 'red' }
  ];

  // Filtering applications
  const filteredApps = useMemo(() => {
    if (!searchQuery.trim()) return applications;
    const query = searchQuery.toLowerCase();
    return applications.filter((app) => 
      app.companyName.toLowerCase().includes(query) ||
      app.hiringPosition.toLowerCase().includes(query) ||
      (app.notes && app.notes.toLowerCase().includes(query))
    );
  }, [applications, searchQuery]);

  // Handle Drag / Quick Move of Kanban Card
  const moveAppStatus = (appId, nextStatus) => {
    playButtonSound();
    updateApplication(appId, { status: nextStatus });
    addToast(`Status updated to ${nextStatus}`, 'success');
  };

  // Open Document Modal
  const openDocsModal = (app) => {
    playButtonSound();
    setActiveApp(app);
    setActiveDocTab('coverLetter');
    setEditedDocText(app.documents?.coverLetter || '');
    setIsEditingDoc(false);
  };

  const handleDocTabChange = (tabKey) => {
    playButtonSound();
    setActiveDocTab(tabKey);
    setEditedDocText(activeApp.documents?.[tabKey] || '');
    setIsEditingDoc(false);
  };

  const handleSaveDocEdit = () => {
    playButtonSound();
    const updatedDocs = { ...activeApp.documents, [activeDocTab]: editedDocText };
    updateApplication(activeApp.id, { documents: updatedDocs });
    setActiveApp(prev => ({ ...prev, documents: updatedDocs }));
    setIsEditingDoc(false);
    addToast('Document saved successfully!', 'success');
  };

  const handleCopyDoc = () => {
    playButtonSound();
    navigator.clipboard.writeText(editedDocText)
      .then(() => addToast('Copied to clipboard!', 'success'))
      .catch(() => addToast('Failed to copy', 'error'));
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
      exportToDOCX(editedDocText, activeApp.companyName, activeApp.hiringPosition, docLabels[activeDocTab]);
      addToast('Word file downloaded!', 'success');
    } else {
      exportToPDF(editedDocText, activeApp.companyName, activeApp.hiringPosition, pdfTemplate);
      addToast('PDF downloaded!', 'success');
    }
  };

  return (
    <div className="dashboard-page">
      <Helmet>
        <title>Dashboard - Letterly AI</title>
      </Helmet>

      <div className="container dashboard-container">
        {/* Welcome Section & Statistics */}
        <div className="dashboard-header folio-route-header">
          <div>
            <span className="editorial-kicker">02 / APPLICATION TRACKER</span><h1>Keep moving.</h1>
            <p className="subtitle">Manage and track your active job applications in one workspace.</p>
          </div>
          <FolioArtifact variant="tracker"/><div className="quick-actions">
            <Link to="/workspace" className="btn btn-primary">
              <Plus size={16} /> New Application
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="folio-section-bar"><span>01 / PERFORMANCE INDEX</span><span>YOUR APPLICATION DATA</span></div><div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Applications</div>
            <div className="stat-value">{stats.total}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Applications This Month</div>
            <div className="stat-value">{stats.thisMonthApps}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Active Interviews</div>
            <div className="stat-value">{stats.interviews}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Response Rate</div>
            <div className="stat-value">{stats.responseRate}%</div>
          </div>
        </div>

        {/* Filters and View Controls */}
        <div className="folio-section-bar"><span>02 / OPPORTUNITY PIPELINE</span><span>BOARD / LIST</span></div><div className="dashboard-controls">
          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search by company or role..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="view-toggle">
            <button 
              className={`toggle-btn ${viewMode === 'kanban' ? 'active' : ''}`}
              onClick={() => { playButtonSound(); setViewMode('kanban'); }}
              title="Kanban Board View"
            >
              <Kanban size={16} /> Kanban
            </button>
            <button 
              className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => { playButtonSound(); setViewMode('list'); }}
              title="List Table View"
            >
              <List size={16} /> List
            </button>
          </div>
        </div>

        {/* Empty State */}
        {applications.length === 0 && (
          <div className="dashboard-empty-state">
            <Eye size={48} className="empty-icon" />
            <h3>No job applications found</h3>
            <p>Ready to start applying? Create your first application workspace pipeline.</p>
            <Link to="/workspace" className="btn btn-primary mt-4">
              <Plus size={16} /> Add First Application
            </Link>
          </div>
        )}

        {/* --- KANBAN VIEW --- */}
        {applications.length > 0 && viewMode === 'kanban' && (
          <div className="kanban-board">
            {kanbanColumns.map((col) => {
              const colApps = filteredApps.filter(app => app.status === col.id);
              return (
                <div key={col.id} className={`kanban-column col-${col.color}`}>
                  <div className="column-header">
                    <div className="header-title-row">
                      <span className="dot"></span>
                      <h4>{col.title}</h4>
                    </div>
                    <span className="count-badge">{colApps.length}</span>
                  </div>

                  <div className="column-cards">
                    {colApps.map((app) => (
                      <div key={app.id} className="kanban-card">
                        <div className="card-top">
                          <strong>{app.companyName}</strong>
                          <span>{app.hiringPosition}</span>
                        </div>
                        
                        <div className="card-meta">
                          <Calendar size={12} />
                          <span>{new Date(app.date).toLocaleDateString()}</span>
                        </div>

                        {app.notes && (
                          <div className="card-notes">
                            {app.notes}
                          </div>
                        )}

                        <div className="card-actions">
                          <button 
                            className="card-action-btn"
                            onClick={() => openDocsModal(app)}
                            title="View Generated Docs"
                          >
                            <FileText size={14} /> Docs
                          </button>

                          <div className="kanban-card-moves">
                            {kanbanColumns.map((moveCol) => {
                              if (moveCol.id === app.status) return null;
                              return (
                                <button
                                  key={moveCol.id}
                                  className={`move-btn move-${moveCol.color}`}
                                  onClick={() => moveAppStatus(app.id, moveCol.id)}
                                  title={`Move to ${moveCol.title}`}
                                >
                                  {moveCol.title[0]}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* --- LIST VIEW --- */}
        {applications.length > 0 && viewMode === 'list' && (
          <div className="list-view-table-wrapper">
            <table className="list-view-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Date Added</th>
                  <th>Status</th>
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
                      <span className={`status-badge status-${app.status.toLowerCase()}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button 
                          className="btn btn-outline btn-xs"
                          onClick={() => openDocsModal(app)}
                        >
                          <Eye size={12} /> View Docs
                        </button>
                        <button 
                          className="btn btn-outline btn-xs"
                          onClick={() => { playButtonSound(); duplicateApplication(app.id); addToast('Application duplicated!', 'success'); }}
                        >
                          <FilePlus2 size={12} /> Duplicate
                        </button>
                        <button 
                          className="btn btn-outline btn-xs text-danger"
                          onClick={() => { playButtonSound(); deleteApplication(app.id); addToast('Application deleted!', 'success'); }}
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
        )}
      </div>

      {/* --- DOCUMENT VIEWER MODAL --- */}
      {activeApp && (
        <div className="docs-modal-overlay">
          <div className="docs-modal-box">
            <div className="docs-modal-header">
              <div>
                <h2>{activeApp.companyName}</h2>
                <p>{activeApp.hiringPosition} — Generated Application Materials</p>
              </div>
              <button 
                className="close-modal-btn"
                onClick={() => { playButtonSound(); setActiveApp(null); }}
              >
                <X size={20} />
              </button>
            </div>

            <div className="docs-modal-body">
              {/* Tabs list */}
              <div className="modal-tabs">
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
                    className={`modal-tab-btn ${activeDocTab === t.key ? 'active' : ''}`}
                    onClick={() => handleDocTabChange(t.key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Text editor */}
              <div className="modal-editor-container">
                {isEditingDoc ? (
                  <textarea 
                    className="modal-textarea"
                    value={editedDocText}
                    onChange={(e) => setEditedDocText(e.target.value)}
                  />
                ) : (
                  <div className="modal-viewer">
                    {editedDocText || <span className="empty-text">No document generated.</span>}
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
                    <button className="btn btn-outline btn-sm" onClick={handleCopyDoc}>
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
