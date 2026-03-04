import { computeResumeScore } from './resumeScore.js';

function clamp(value) {
  return Math.max(0, Math.min(100, value));
}

function average(values) {
  if (!values.length) return 0;
  return values.reduce((sum, item) => sum + item, 0) / values.length;
}

function applicationProgressScore(applications) {
  if (!applications.length) return 0;
  const map = {
    Saved: 20,
    Applied: 40,
    'Interview Scheduled': 60,
    'Interview Completed': 75,
    Offer: 100,
    Rejected: 15,
  };
  return average(applications.map((entry) => map[entry.stage] ?? 0));
}

function latestAlignmentScore(jdAnalyses) {
  if (!jdAnalyses.length) return 0;
  return clamp(jdAnalyses[0].alignmentScore ?? 0);
}

export function computePlacementScore(state) {
  const jobMatchQuality = clamp(average(state.jobMatches.map((job) => job.matchScore || 0)));
  const jdSkillAlignment = latestAlignmentScore(state.jdAnalyses);
  const resumeAtsScore = computeResumeScore(state.resumeData);
  const applicationProgress = applicationProgressScore(state.applications);
  const practiceCompletion = clamp(Number(state.preferences.practiceCompletion || 0));

  const weighted =
    (jobMatchQuality * 0.3) +
    (jdSkillAlignment * 0.25) +
    (resumeAtsScore * 0.25) +
    (applicationProgress * 0.1) +
    (practiceCompletion * 0.1);

  return Math.round(clamp(weighted));
}
