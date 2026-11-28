export default {
  mode: 'slots',
  instructions:
    'Drag each milestone card to Yoshua Bengio\'s correct year on the deep-learning timeline.',
  cardsTitle: 'Bengio Milestones',
  timelineTitle: "Bengio's Career (1991 → 2018)",
  pointsPerMatch: 15,
  items: [
    {
      id: 'phd',
      marker: '1991',
      // source: Bengio PhD — McGill University / Université de Montréal 1991
      title: 'Completed PhD in CS',
      detail: 'Graduated from McGill, then joined MIT and AT&T Bell Labs as a researcher.',
    },
    {
      id: 'rnn-lm',
      marker: '2001',
      // source: Bengio et al. — "A Neural Probabilistic Language Model" JMLR 2003 (work began ~2001)
      // TODO: Paper published 2003 but seminal work started 2001 — using 2001 as research start
      title: 'Neural Language Model Research',
      detail: 'Began work on the first neural probabilistic language model using RNNs.',
    },
    {
      id: 'deep-belief',
      marker: '2007',
      // source: Bengio et al. — "Greedy Layer-Wise Training of Deep Networks" NIPS 2007
      title: 'Greedy Layer-Wise Pre-Training',
      detail: 'Showed deep nets could be trained layer by layer, sparking the deep learning revival.',
    },
    {
      id: 'attention',
      marker: '2015',
      // source: Bahdanau, Cho, Bengio — "Neural Machine Translation by Jointly Learning to Align and Translate" ICLR 2015
      title: 'Co-invented Attention Mechanism',
      detail: 'The soft attention paper that paved the road to Transformers.',
    },
    {
      id: 'turing-award',
      marker: '2018',
      // source: ACM Turing Award 2018 — Bengio, Hinton, LeCun (announced 2019)
      title: 'Won the ACM Turing Award',
      detail: 'Shared with Hinton and LeCun for conceptual and engineering breakthroughs in deep learning.',
    },
  ],
};
