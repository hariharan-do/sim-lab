export default {
  mode: 'slots',
  instructions:
    'Match each AI model era to the approximate parameter count milestone it crossed.',
  cardsTitle: 'AI Model Eras',
  timelineTitle: 'AI Parameter Growth (1980s → 2023)',
  pointsPerMatch: 15,
  items: [
    {
      id: 'early-nn',
      marker: '1980s',
      // source: LeCun's early CNNs / Rumelhart backprop era — thousands of params
      title: 'Early Neural Nets',
      detail: 'First deep nets for handwriting recognition: thousands of parameters on CPUs.',
    },
    {
      id: 'alexnet',
      marker: '2012',
      // source: Krizhevsky et al. — AlexNet 60 million parameters, NIPS 2012
      title: 'AlexNet — 60 M params',
      detail: 'AlexNet won ImageNet with 60 million parameters trained on two GPUs.',
    },
    {
      id: 'bert',
      marker: '2018',
      // source: Devlin et al. — BERT-Large 340 M parameters, Google 2018
      title: 'BERT — 340 M params',
      detail: "Google's BERT set NLP benchmarks with 340 million Transformer parameters.",
    },
    {
      id: 'gpt3',
      marker: '2020',
      // source: Brown et al. — GPT-3 175 B parameters, OpenAI 2020
      title: 'GPT-3 — 175 B params',
      detail: 'OpenAI released GPT-3 with 175 billion parameters, enabling few-shot learning.',
    },
    {
      id: 'chinchilla',
      marker: '2022',
      // source: Hoffmann et al. — Chinchilla 70 B params, DeepMind 2022; Chinchilla scaling laws
      title: 'Chinchilla Scaling Laws — 70 B params',
      detail: 'DeepMind showed compute-optimal training: smaller models on more tokens beat brute size.',
    },
    {
      id: 'gpt4',
      marker: '2023',
      // source: OpenAI GPT-4 Technical Report 2023 — parameter count undisclosed; est. ~1 T
      // TODO: OpenAI has not officially confirmed GPT-4 parameter count; "~1 T" is widely cited estimate
      title: 'GPT-4 era — ~1 T params (est.)',
      detail: 'Multimodal frontier models crossed an estimated trillion parameters.',
    },
  ],
};
