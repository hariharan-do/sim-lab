export default {
  mode: 'slots',
  instructions:
    'Drag each milestone card to Geoffrey Hinton\'s correct year on the deep-learning timeline.',
  cardsTitle: 'Hinton Milestones',
  timelineTitle: "Hinton's Career (1978 → 2023)",
  pointsPerMatch: 15,
  items: [
    {
      id: 'phd',
      marker: '1978',
      // source: Hinton PhD — University of Edinburgh 1978
      title: 'PhD at University of Edinburgh',
      detail: 'Completed his PhD on "Relaxation and its role in vision" under Christopher Longuet-Higgins.',
    },
    {
      id: 'backprop',
      marker: '1986',
      // source: Rumelhart, Hinton, Williams — "Learning representations by back-propagating errors" Nature 1986
      title: 'Co-authored Backpropagation Paper',
      detail: 'The Nature paper with Rumelhart & Williams that made multi-layer nets trainable.',
    },
    {
      id: 'boltzmann',
      marker: '1985',
      // source: Hinton & Sejnowski — "A Learning Algorithm for Boltzmann Machines" 1983/1985
      // TODO: Original manuscript circulated 1983, published version 1985 — using 1985
      title: 'Restricted Boltzmann Machines',
      detail: 'Introduced RBMs as building blocks for generative deep models.',
    },
    {
      id: 'alexnet',
      marker: '2012',
      // source: Krizhevsky, Sutskever, Hinton — "ImageNet Classification with Deep CNNs" NIPS 2012
      title: 'AlexNet Wins ImageNet',
      detail: 'AlexNet (Krizhevsky, Sutskever, Hinton) slashed the ImageNet error rate and launched the GPU-deep-learning era.',
    },
    {
      id: 'turing-award',
      marker: '2018',
      // source: ACM Turing Award 2018
      title: 'Won the ACM Turing Award',
      detail: 'Shared with Bengio and LeCun for deep learning breakthroughs.',
    },
    {
      id: 'google-exit',
      marker: '2023',
      // source: Reuters/NYT — Hinton left Google in May 2023 to speak freely about AI risks
      title: 'Left Google to Warn on AI Risk',
      detail: 'Resigned from Google to speak freely about existential risks of advanced AI.',
    },
  ],
};
