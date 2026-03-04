const KEYWORDS = [
  'react',
  'typescript',
  'javascript',
  'node.js',
  'postgresql',
  'graphql',
  'aws',
  'docker',
  'git',
  'testing',
  'communication',
  'problem solving',
  'system design',
];

function normalizeSkill(skill) {
  return skill.toLowerCase().replace(/\s+/g, ' ').trim();
}

export function extractRequiredSkills(jdText) {
  const text = String(jdText || '').toLowerCase();
  return KEYWORDS.filter((keyword) => text.includes(keyword));
}

export function buildRoundMapping(skills) {
  const rounds = [];
  if (skills.some((skill) => ['react', 'typescript', 'javascript'].includes(skill))) {
    rounds.push({ title: 'Frontend Round', focus: ['React', 'TypeScript', 'UI execution'] });
  }
  if (skills.some((skill) => ['node.js', 'postgresql', 'graphql', 'aws', 'docker'].includes(skill))) {
    rounds.push({ title: 'Backend/System Round', focus: ['API design', 'Data layer', 'Deployment basics'] });
  }
  if (skills.some((skill) => ['communication', 'problem solving', 'system design'].includes(skill))) {
    rounds.push({ title: 'Managerial/Behavioral Round', focus: ['Communication', 'Problem solving', 'Decision clarity'] });
  }
  if (rounds.length === 0) {
    rounds.push({ title: 'General Technical Round', focus: ['Programming fundamentals', 'Problem solving'] });
  }
  return rounds;
}

export function analyzeJdAgainstResume({ jdText, resumeSkills, jobId }) {
  const requiredSkills = extractRequiredSkills(jdText);
  const normalizedResumeSkills = resumeSkills.map(normalizeSkill);
  const missingSkills = requiredSkills.filter((skill) => !normalizedResumeSkills.includes(normalizeSkill(skill)));
  const alignmentScore = requiredSkills.length === 0
    ? 0
    : Math.round(((requiredSkills.length - missingSkills.length) / requiredSkills.length) * 100);

  return {
    id: jobId || `analysis-${Date.now()}`,
    createdAt: new Date().toISOString(),
    jobId: jobId || null,
    jdText,
    requiredSkills,
    missingSkills,
    alignmentScore,
    roundMapping: buildRoundMapping(requiredSkills),
    suggestions: missingSkills.map((skill) => `Add ${skill} in resume/projects for better alignment.`),
  };
}
