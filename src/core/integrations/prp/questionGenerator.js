const QUESTION_BANK = {
  DSA: [
    'How would you optimize search in a sorted dataset?',
    'Explain the difference between BFS and DFS with use cases.',
  ],
  Algorithms: [
    'Explain dynamic programming and give one real-world application.',
  ],
  OOP: [
    'Explain the four pillars of OOP with examples.',
  ],
  DBMS: [
    'Explain normalization up to 3NF with an example.',
  ],
  OS: [
    'Explain deadlock and prevention strategies.',
  ],
  Networks: [
    'Explain the difference between TCP and UDP.',
  ],
  React: [
    'Explain reconciliation and virtual DOM in React.',
  ],
  'Node.js': [
    'How does the Node.js event loop work?',
  ],
  SQL: [
    'Explain indexing and performance tradeoffs in SQL.',
  ],
  AWS: [
    'Compare EC2, Lambda, and ECS for backend workloads.',
  ],
};

const GENERIC_QUESTIONS = [
  'Tell me about a project you are most proud of and why.',
  'How do you approach debugging an unfamiliar issue?',
  'Explain a complex technical concept to a non-technical stakeholder.',
  'How do you prioritize work under multiple deadlines?',
];

export function generateQuestions(flatSkills) {
  const result = [];
  const used = new Set();

  for (const skill of flatSkills) {
    const bank = QUESTION_BANK[skill];
    if (!bank) continue;
    for (const question of bank) {
      if (!used.has(question)) {
        result.push(question);
        used.add(question);
      }
    }
  }

  for (const question of GENERIC_QUESTIONS) {
    if (result.length >= 10) break;
    if (!used.has(question)) {
      result.push(question);
      used.add(question);
    }
  }

  return result.slice(0, 10);
}
