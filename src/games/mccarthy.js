export default {
  mode: 'slots',
  instructions:
    'Drag each milestone card onto its matching year on the timeline (or tap a card, then tap a year).',
  cardsTitle: 'Milestone Cards',
  timelineTitle: 'AI Timeline (1956 → 1971)',
  pointsPerMatch: 20,
  items: [
    {
      id: 'dartmouth',
      marker: '1956',
      title: 'Coined "Artificial Intelligence"',
      detail: 'Organized the Dartmouth Workshop that launched AI as a field.',
    },
    {
      id: 'lisp',
      marker: '1958',
      title: 'Created Lisp',
      detail: 'Invented the symbolic programming language that powered early AI.',
    },
    {
      id: 'advice-taker',
      marker: '1959',
      title: 'Proposed the Advice Taker',
      detail: 'Designed a knowledge-based system for common-sense reasoning.',
    },
    {
      id: 'time-sharing',
      marker: '1961',
      title: 'Pioneered Time-Sharing',
      detail: 'Envisioned computing as a shared public utility.',
    },
    {
      id: 'turing-award',
      marker: '1971',
      title: 'Won the Turing Award',
      detail: 'Honored by the ACM for foundational AI research.',
    },
  ],
};
