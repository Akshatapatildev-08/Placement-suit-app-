export function generatePlan(flatSkills, categories) {
  const hasCategory = (name) => Boolean(categories[name]);
  const day1 = {
    day: 'Day 1',
    title: 'Core foundations',
    tasks: [
      'Revise OOP, OS, DBMS essentials.',
      'Review one primary programming language deeply.',
      'Practice 20 aptitude/logical questions.',
    ],
  };
  const day2 = {
    day: 'Day 2',
    title: 'Networking and SQL',
    tasks: [
      'Revise TCP/UDP, HTTP flow, and system basics.',
      'Solve join/aggregation SQL queries.',
      'Write notes for quick revision.',
    ],
  };
  const day3 = {
    day: 'Day 3',
    title: 'DSA practice',
    tasks: [
      'Solve arrays, strings, hashing questions.',
      'Review complexity analysis.',
    ],
  };
  const day4 = {
    day: 'Day 4',
    title: 'Advanced coding',
    tasks: [
      'Solve trees, graphs, and DP patterns.',
      'Run one timed coding mock.',
    ],
  };
  const day5 = {
    day: 'Day 5',
    title: 'Project and resume alignment',
    tasks: [
      'Prepare project walkthrough stories.',
      'Align resume bullets with JD keywords.',
      'Document measurable outcomes.',
    ],
  };
  if (hasCategory('Web')) day5.tasks.push('Revise React/Node architecture tradeoffs.');
  if (hasCategory('Cloud/DevOps')) day5.tasks.push('Revise deployment and CI/CD basics.');

  const day6 = {
    day: 'Day 6',
    title: 'Mock interview',
    tasks: [
      'Practice technical + behavioral mock interview.',
      'Answer STAR format behavioral prompts.',
    ],
  };
  const day7 = {
    day: 'Day 7',
    title: 'Final revision',
    tasks: [
      'Review weak topics from previous days.',
      'Refresh project details and resume points.',
      'Prepare final checklist before interviews.',
    ],
  };

  return [day1, day2, day3, day4, day5, day6, day7];
}
