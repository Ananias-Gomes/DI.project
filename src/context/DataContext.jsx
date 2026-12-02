import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { cloneInitialData } from '../data/mockData';

const DataContext = createContext(null);
const STORAGE_KEY = 'askfor.demoData.v1';

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return cloneInitialData();
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed.students) || !Array.isArray(parsed.assessments) || !Array.isArray(parsed.contacts)) {
      return cloneInitialData();
    }
    return parsed;
  } catch (_) {
    return cloneInitialData();
  }
}

export function DataProvider({ children }) {
  const [data, setData] = useState(loadData);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (_) { /* storage quota/private mode */ }
  }, [data]);

  const addAssessment = useCallback((assessment) => {
    setData((current) => ({
      ...current,
      assessments: [...current.assessments, { ...assessment, id: `grade-${Date.now()}-${Math.random().toString(16).slice(2)}` }],
    }));
  }, []);

  const addContact = useCallback((contact) => {
    setData((current) => ({
      ...current,
      contacts: [...current.contacts, { ...contact, id: `contact-${Date.now()}`, sentAt: new Date().toISOString() }],
    }));
  }, []);

  const restoreDemoData = useCallback(() => setData(cloneInitialData()), []);

  const value = useMemo(() => ({
    students: data.students,
    assessments: data.assessments,
    contacts: data.contacts,
    addAssessment,
    addContact,
    restoreDemoData,
  }), [data, addAssessment, addContact, restoreDemoData]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData deve ser usado dentro de DataProvider.');
  return context;
}
