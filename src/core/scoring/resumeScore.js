function hasText(value) {
  return String(value || '').trim().length > 0;
}

function hasAny(list, accessor) {
  return Array.isArray(list) && list.some((item) => hasText(accessor(item)));
}

export function computeResumeScore(resumeData) {
  let score = 0;
  if (hasText(resumeData.name)) score += 10;
  if (hasText(resumeData.email)) score += 10;
  if (String(resumeData.summary || '').trim().length > 50) score += 10;
  if (hasAny(resumeData.experience, (item) => item.details)) score += 15;
  if (hasAny(resumeData.education, (item) => item.school)) score += 10;
  if (Array.isArray(resumeData.skills) && resumeData.skills.length >= 5) score += 10;
  if (hasAny(resumeData.projects, (item) => item.title || item.description)) score += 10;
  if (hasText(resumeData.phone)) score += 5;
  if (hasText(resumeData.links?.linkedin)) score += 5;
  if (hasText(resumeData.links?.github)) score += 5;

  const actionVerbPattern = /\b(built|led|designed|improved|developed|implemented|optimized|created)\b/i;
  if (actionVerbPattern.test(String(resumeData.summary || ''))) score += 10;

  return Math.min(100, score);
}
