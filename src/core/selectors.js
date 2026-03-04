import { computeResumeScore } from './scoring/resumeScore.js';

export function selectResumeScore(state) {
  return computeResumeScore(state.resumeData);
}

export function selectLatestAnalysis(state) {
  return state.jdAnalyses[0] || null;
}

export function selectApplicationPipeline(state) {
  const base = {
    Saved: 0,
    Applied: 0,
    'Interview Scheduled': 0,
    'Interview Completed': 0,
    Offer: 0,
    Rejected: 0,
  };
  for (const item of state.applications) {
    if (base[item.stage] !== undefined) base[item.stage] += 1;
  }
  return base;
}

export function selectWeakSkillAlert(state) {
  const latest = selectLatestAnalysis(state);
  if (!latest || latest.missingSkills.length === 0) return null;
  return `Missing skills from latest JD: ${latest.missingSkills.slice(0, 3).join(', ')}`;
}

export function selectNextAction(state) {
  const resumeScore = selectResumeScore(state);
  const latest = selectLatestAnalysis(state);
  if (resumeScore < 70) return 'Improve resume ATS score to 70+ by filling summary and projects.';
  if (!latest) return 'Analyze a saved job description to unlock JD alignment guidance.';
  if (latest.missingSkills.length > 0) return 'Update resume with missing JD skills for better alignment.';
  return 'Move at least one saved job to Applied stage in applications pipeline.';
}

export function selectNotifications(state) {
  const notices = [];
  const highMatch = state.jobMatches.find((job) => job.matchScore >= 85);
  const resumeScore = selectResumeScore(state);
  const latest = selectLatestAnalysis(state);

  if (highMatch) notices.push(`New high match job found: ${highMatch.title} at ${highMatch.company}.`);
  if (resumeScore < 70) notices.push('Resume score below 70. Improve summary, skills, and project evidence.');
  if (latest && latest.missingSkills.length > 0) notices.push('JD analyzed but resume alignment is incomplete.');

  const upcomingInterview = state.applications.find((item) => item.stage === 'Interview Scheduled');
  if (upcomingInterview) notices.push(`Interview scheduled soon for ${upcomingInterview.jobTitle}.`);

  if (state.lastActivity) {
    const last = new Date(state.lastActivity).getTime();
    const days = (Date.now() - last) / (1000 * 60 * 60 * 24);
    if (days >= 3) notices.push('No activity detected for 3 days. Continue your placement flow.');
  }

  return notices;
}
