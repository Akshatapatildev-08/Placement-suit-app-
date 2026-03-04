import { createContext, createElement, useContext, useEffect, useMemo, useReducer } from 'react';
import { computePlacementScore } from '../scoring/placementScore.js';
import { jobsData } from '../data/jobsData.js';

const STORAGE_KEY = 'placementSuiteState';

export function createInitialPlatformState() {
  return {
    preferences: {
      selectedJobId: null,
      practiceCompletion: 20,
      notificationsEnabled: true,
      deploymentLink: '',
      githubLink: '',
    },
    resumeData: {
      name: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      skills: [],
      projects: [],
      experience: [],
      education: [],
      projectDraft: { title: '', description: '' },
      experienceDraft: { company: '', role: '', details: '' },
      educationDraft: { school: '', degree: '', details: '' },
      links: {
        github: '',
        linkedin: '',
      },
    },
    jobMatches: jobsData,
    applications: [],
    jdAnalyses: [],
    readinessScore: 0,
    lastActivity: null,
  };
}

function withComputedScore(nextState) {
  return {
    ...nextState,
    readinessScore: computePlacementScore(nextState),
  };
}

function normalizeLoadedState(raw) {
  const base = createInitialPlatformState();
  if (!raw || typeof raw !== 'object') return withComputedScore(base);
  const merged = {
    ...base,
    ...raw,
    preferences: { ...base.preferences, ...(raw.preferences || {}) },
    resumeData: {
      ...base.resumeData,
      ...(raw.resumeData || {}),
      links: { ...base.resumeData.links, ...(raw.resumeData?.links || {}) },
      skills: Array.isArray(raw.resumeData?.skills) ? raw.resumeData.skills : [],
      projects: Array.isArray(raw.resumeData?.projects) ? raw.resumeData.projects : [],
      experience: Array.isArray(raw.resumeData?.experience) ? raw.resumeData.experience : [],
      education: Array.isArray(raw.resumeData?.education) ? raw.resumeData.education : [],
      projectDraft: { ...base.resumeData.projectDraft, ...(raw.resumeData?.projectDraft || {}) },
      experienceDraft: { ...base.resumeData.experienceDraft, ...(raw.resumeData?.experienceDraft || {}) },
      educationDraft: { ...base.resumeData.educationDraft, ...(raw.resumeData?.educationDraft || {}) },
    },
    jobMatches: Array.isArray(raw.jobMatches) ? raw.jobMatches : base.jobMatches,
    applications: Array.isArray(raw.applications) ? raw.applications : [],
    jdAnalyses: Array.isArray(raw.jdAnalyses) ? raw.jdAnalyses : [],
  };
  return withComputedScore(merged);
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return withComputedScore(createInitialPlatformState());
    return normalizeLoadedState(JSON.parse(raw));
  } catch {
    return withComputedScore(createInitialPlatformState());
  }
}

function persist(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function touch(state) {
  return { ...state, lastActivity: new Date().toISOString() };
}

function upsertApplication(applications, payload) {
  const existingIndex = applications.findIndex((entry) => entry.jobId === payload.jobId);
  if (existingIndex === -1) return [...applications, payload];
  const copy = [...applications];
  copy[existingIndex] = { ...copy[existingIndex], ...payload };
  return copy;
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_RESUME_DATA': {
      return withComputedScore(touch({ ...state, resumeData: { ...state.resumeData, ...action.payload } }));
    }
    case 'SET_RESUME_LINKS': {
      return withComputedScore(
        touch({
          ...state,
          resumeData: {
            ...state.resumeData,
            links: { ...state.resumeData.links, ...action.payload },
          },
        }),
      );
    }
    case 'SAVE_JOB': {
      const application = {
        id: `app-${action.payload.id}`,
        jobId: action.payload.id,
        jobTitle: action.payload.title,
        company: action.payload.company,
        stage: 'Saved',
        updatedAt: new Date().toISOString(),
      };
      return withComputedScore(
        touch({
          ...state,
          preferences: { ...state.preferences, selectedJobId: action.payload.id },
          applications: upsertApplication(state.applications, application),
        }),
      );
    }
    case 'SET_SELECTED_JOB': {
      return withComputedScore({ ...state, preferences: { ...state.preferences, selectedJobId: action.payload } });
    }
    case 'ADD_JD_ANALYSIS': {
      const nextAnalyses = [action.payload, ...state.jdAnalyses.filter((entry) => entry.id !== action.payload.id)];
      return withComputedScore(touch({ ...state, jdAnalyses: nextAnalyses }));
    }
    case 'UPDATE_APPLICATION_STAGE': {
      const applications = state.applications.map((entry) => {
        if (entry.id !== action.payload.id) return entry;
        return { ...entry, stage: action.payload.stage, updatedAt: new Date().toISOString() };
      });
      return withComputedScore(touch({ ...state, applications }));
    }
    case 'SET_PREFERENCES': {
      return withComputedScore(
        touch({
          ...state,
          preferences: { ...state.preferences, ...action.payload },
        }),
      );
    }
    default:
      return state;
  }
}

const PlatformContext = createContext(null);

export function PlatformProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  useEffect(() => {
    persist(state);
  }, [state]);

  return createElement(PlatformContext.Provider, { value }, children);
}

export function usePlatform() {
  const context = useContext(PlatformContext);
  if (!context) throw new Error('usePlatform must be used inside PlatformProvider');
  return context;
}
