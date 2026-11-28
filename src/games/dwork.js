export default {
  mode: 'slots',
  instructions:
    'Arrange Cynthia Dwork\'s key contributions to privacy and fairness on the research timeline.',
  cardsTitle: 'Dwork Milestones',
  timelineTitle: "Dwork's Research (1983 → 2012)",
  pointsPerMatch: 17,
  items: [
    {
      id: 'phd',
      marker: '1983',
      // source: Dwork PhD — Cornell University 1983
      title: 'PhD at Cornell University',
      detail: 'Completed doctoral research in theoretical computer science at Cornell.',
    },
    {
      id: 'hashcash-ancestor',
      marker: '1992',
      // source: Dwork & Naor — "Pricing via Processing or Combatting Junk Mail" CRYPTO 1992
      title: 'Pricing via Processing',
      detail: 'Introduced proof-of-work pricing to combat email spam — a precursor to Hashcash and PoW in crypto.',
    },
    {
      id: 'dp-def',
      marker: '2006',
      // source: Dwork, McSherry, Nissim, Smith — "Calibrating Noise to Sensitivity in Private Data Analysis" TCC 2006
      title: 'Defined Differential Privacy',
      detail: 'Formally defined ε-differential privacy, giving a mathematical guarantee of individual privacy in data releases.',
    },
    {
      id: 'dp-book',
      marker: '2014',
      // source: Dwork & Roth — "The Algorithmic Foundations of Differential Privacy" FnTCS 2014
      title: 'Algorithmic Foundations of Differential Privacy',
      detail: 'Co-authored the canonical textbook establishing differential privacy as a field.',
    },
    {
      id: 'fairness',
      marker: '2012',
      // source: Dwork et al. — "Fairness Through Awareness" ITCS 2012
      title: 'Fairness Through Awareness',
      detail: 'Proposed the first formal framework for individual algorithmic fairness, connecting it to privacy.',
    },
  ],
};
