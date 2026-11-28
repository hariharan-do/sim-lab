export default {
  mode: 'slots',
  instructions:
    'Drag each milestone card to the correct year on Marvin Minsky\'s research timeline.',
  cardsTitle: 'Minsky Milestones',
  timelineTitle: "Minsky's Career (1954 → 1986)",
  pointsPerMatch: 15,
  items: [
    {
      id: 'phd',
      marker: '1954',
      // source: Minsky, M. — "Neural Nets and the Brain Model Problem" Princeton PhD 1954
      title: 'PhD on Neural Nets',
      detail: 'Completed his Princeton dissertation on neural network theory and learning.',
    },
    {
      id: 'ai-lab',
      marker: '1959',
      // source: MIT AI Laboratory founding — Minsky & McCarthy co-founded 1959
      title: 'Co-founded MIT AI Lab',
      detail: 'With John McCarthy, founded the MIT Artificial Intelligence Laboratory.',
    },
    {
      id: 'perceptrons',
      marker: '1969',
      // source: Minsky & Papert — "Perceptrons" MIT Press 1969
      title: 'Published Perceptrons',
      detail: 'Co-authored with Seymour Papert, exposing single-layer neural net limitations.',
    },
    {
      id: 'turing-award',
      marker: '1969',
      // source: ACM Turing Award 1969 — Marvin Minsky
      // TODO: Same year as Perceptrons — disambiguate with month if needed
      title: 'Won the ACM Turing Award',
      detail: 'Honored for foundational contributions to AI and cognitive science.',
    },
    {
      id: 'society-of-mind',
      marker: '1986',
      // source: Minsky, M. — "The Society of Mind" Simon & Schuster 1986
      title: 'Published The Society of Mind',
      detail: 'Proposed the mind as a society of small interacting agents, each unintelligent alone.',
    },
  ],
};
