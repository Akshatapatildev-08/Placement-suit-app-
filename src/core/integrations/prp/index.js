import { extractSkills } from './skillExtractor.js';
import { calculateReadinessScore } from './readinessScore.js';
import { generateQuestions } from './questionGenerator.js';
import { generatePlan } from './planGenerator.js';

export function runPrpAnalysis({ jdText, company, role, resumeSkills, jobId }) {
  const extracted = extractSkills(jdText);
  const resumeNormalized = resumeSkills.map((skill) => String(skill || '').toLowerCase().trim());
  const missingSkills = extracted.flat.filter((skill) => !resumeNormalized.includes(skill.toLowerCase()));
  const alignmentScore = extracted.flat.length === 0
    ? 0
    : Math.round(((extracted.flat.length - missingSkills.length) / extracted.flat.length) * 100);

  return {
    id: jobId || `analysis-${Date.now()}`,
    createdAt: new Date().toISOString(),
    jobId: jobId || null,
    jdText,
    requiredSkills: extracted.flat,
    requiredSkillCategories: extracted.categories,
    categoryCount: extracted.categoryCount,
    missingSkills,
    alignmentScore,
    readinessScore: calculateReadinessScore({
      categoryCount: extracted.categoryCount,
      company,
      role,
      jdText,
    }),
    roundMapping: Object.entries(extracted.categories).map(([category, skills]) => ({
      title: `${category} Round`,
      focus: skills,
    })),
    questions: generateQuestions(extracted.flat),
    plan7Days: generatePlan(extracted.flat, extracted.categories),
  };
}
