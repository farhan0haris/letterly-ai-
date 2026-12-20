import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { getItem, setItem } from '../utils/storage';
import { STORAGE_KEYS } from '../utils/constants';

const HistoryContext = createContext();

export const useHistory = () => {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
};

export const HistoryProvider = ({ children }) => {
  // Legacy History (for backward compatibility)
  const [history, setHistory] = useState(() => {
    return getItem(STORAGE_KEYS.HISTORY, []);
  });

  // New Application Workspace State
  const [applications, setApplications] = useState(() => {
    return getItem('letterly-applications', []);
  });

  const [savedResumes, setSavedResumes] = useState(() => {
    return getItem('letterly-resumes', []);
  });

  const [activeResume, setActiveResumeState] = useState(() => {
    return getItem('letterly-active-resume', null);
  });

  // Sync with LocalStorage
  useEffect(() => {
    setItem(STORAGE_KEYS.HISTORY, history);
  }, [history]);

  useEffect(() => {
    setItem('letterly-applications', applications);
  }, [applications]);

  useEffect(() => {
    setItem('letterly-resumes', savedResumes);
  }, [savedResumes]);

  useEffect(() => {
    setItem('letterly-active-resume', activeResume);
  }, [activeResume]);

  // Legacy History Handlers
  const addToHistory = useCallback((item) => {
    const newItem = {
      ...item,
      id: item.id || Date.now().toString(),
      date: item.date || new Date().toISOString(),
    };
    setHistory((prevHistory) => [newItem, ...prevHistory]);
  }, []);

  const deleteFromHistory = useCallback((id) => {
    setHistory((prevHistory) => prevHistory.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const clearAllData = useCallback(() => {
    setHistory([]);
    setApplications([]);
    setSavedResumes([]);
    setActiveResumeState(null);
  }, []);

  const searchHistory = useCallback((query) => {
    if (!query || !query.trim()) return history;
    const lowerQuery = query.toLowerCase();
    return history.filter(
      (item) =>
        item.company.toLowerCase().includes(lowerQuery) ||
        item.position.toLowerCase().includes(lowerQuery) ||
        item.content.toLowerCase().includes(lowerQuery)
    );
  }, [history]);

  // New Application Handlers
  const addApplication = useCallback((app) => {
    const newApp = {
      ...app,
      id: app.id || Date.now().toString(),
      date: app.date || new Date().toISOString(),
      status: app.status || 'Draft',
      notes: app.notes || '',
      documents: app.documents || {
        coverLetter: '',
        shortCoverLetter: '',
        recruiterEmail: '',
        applicationEmail: '',
        linkedinConnection: '',
        linkedinFollowUp: ''
      }
    };
    setApplications((prev) => [newApp, ...prev]);

    // Also add to legacy history if a cover letter was generated
    if (newApp.documents?.coverLetter) {
      addToHistory({
        id: newApp.id,
        company: newApp.companyName,
        position: newApp.hiringPosition,
        content: newApp.documents.coverLetter,
        tone: newApp.tone || 'professional',
        generationTime: newApp.generationTime || 'N/A',
        date: newApp.date
      });
    }
    return newApp;
  }, [addToHistory]);

  const updateApplication = useCallback((id, updatedFields) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...updatedFields } : app))
    );
  }, []);

  const deleteApplication = useCallback((id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
    // Also delete from legacy history if present
    deleteFromHistory(id);
  }, [deleteFromHistory]);

  const duplicateApplication = useCallback((id) => {
    const appToDup = applications.find((app) => app.id === id);
    if (!appToDup) return;
    const dup = {
      ...appToDup,
      id: Date.now().toString(),
      companyName: `${appToDup.companyName} (Copy)`,
      date: new Date().toISOString(),
    };
    setApplications((prev) => [dup, ...prev]);
    if (dup.documents?.coverLetter) {
      addToHistory({
        id: dup.id,
        company: dup.companyName,
        position: dup.hiringPosition,
        content: dup.documents.coverLetter,
        tone: dup.tone || 'professional',
        generationTime: dup.generationTime || 'N/A',
        date: dup.date
      });
    }
  }, [applications, addToHistory]);

  // Resume Profile Handlers
  const saveResumeProfile = useCallback((profile) => {
    const newProfile = {
      ...profile,
      id: profile.id || Date.now().toString(),
      date: new Date().toISOString()
    };
    setSavedResumes((prev) => {
      const exists = prev.some((p) => p.id === newProfile.id);
      if (exists) {
        return prev.map((p) => (p.id === newProfile.id ? newProfile : p));
      }
      return [newProfile, ...prev];
    });
    setActiveResumeState(newProfile);
    return newProfile;
  }, []);

  const setActiveResume = useCallback((profile) => {
    setActiveResumeState(profile);
  }, []);

  const deleteResumeProfile = useCallback((id) => {
    setSavedResumes((prev) => prev.filter((p) => p.id !== id));
    setActiveResumeState((prev) => (prev && prev.id === id ? null : prev));
  }, []);

  const contextValue = useMemo(
    () => ({
      history,
      addToHistory,
      deleteFromHistory,
      clearHistory,
      clearAllData,
      searchHistory,
      // New fields
      applications,
      savedResumes,
      activeResume,
      addApplication,
      updateApplication,
      deleteApplication,
      duplicateApplication,
      saveResumeProfile,
      setActiveResume,
      deleteResumeProfile,
    }),
    [
      history,
      addToHistory,
      deleteFromHistory,
      clearHistory,
      clearAllData,
      searchHistory,
      applications,
      savedResumes,
      activeResume,
      addApplication,
      updateApplication,
      deleteApplication,
      duplicateApplication,
      saveResumeProfile,
      setActiveResume,
      deleteResumeProfile,
    ]
  );

  return (
    <HistoryContext.Provider value={contextValue}>
      {children}
    </HistoryContext.Provider>
  );
};
