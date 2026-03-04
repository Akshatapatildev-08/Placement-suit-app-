export function calculateReadinessScore({ categoryCount, company, role, jdText }) {
  let score = 50;
  score += Math.min(categoryCount * 5, 30);
  if (company && company.trim().length > 0) score += 10;
  if (role && role.trim().length > 0) score += 10;
  if (jdText && jdText.length > 800) score += 10;
  return Math.min(score, 100);
}
