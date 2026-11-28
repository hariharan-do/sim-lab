export default {
  instructions:
    'Adjust model sensitivity, specificity, and decision threshold to meet the diagnostic target for each scan type.',
  readoutTitle: 'Diagnostic AI Panel',
  sliders: [
    {
      id: 'sensitivity',
      label: 'Sensitivity (Recall)',
      unit: '%',
      min: 50,
      max: 99,
      step: 1,
      defaultValue: 80,
    },
    {
      id: 'specificity',
      label: 'Specificity',
      unit: '%',
      min: 50,
      max: 99,
      step: 1,
      defaultValue: 80,
    },
    {
      id: 'threshold',
      label: 'Decision Threshold',
      unit: '%',
      min: 20,
      max: 80,
      step: 5,
      defaultValue: 50,
    },
  ],
  computeMetrics: ({ sensitivity, specificity, threshold }) => {
    // source: Fawcett — "An Introduction to ROC Analysis" Pattern Recognition Letters 2006
    const ppv  = Math.round((sensitivity * 0.9) / (sensitivity * 0.9 + (100 - specificity) * 0.1));
    const f1   = Math.round((2 * sensitivity * ppv) / (sensitivity + ppv + 1));
    const risk = threshold < 35 ? 'Many False Positives' : threshold > 65 ? 'Missing Cases' : 'Balanced';
    return {
      statusLabel: risk,
      summary: `Sensitivity ${sensitivity}% | Specificity ${specificity}% | Threshold ${threshold}%`,
      bars: [
        { label: 'Sensitivity (Recall)', value: sensitivity, max: 100, display: `${sensitivity}%`, color: 'bg-skytoy-400' },
        { label: 'F1 Score (est.)',       value: f1,          max: 100, display: `${f1}%`,          color: 'bg-mint-300'   },
      ],
    };
  },
  challenges: [
    {
      title: 'Cancer Screening — Maximise Recall',
      // source: WHO cancer screening guidelines — high sensitivity critical to avoid missing cases
      goal: 'Set sensitivity ≥ 95% to avoid missing cancers. Keep specificity ≥ 70%, threshold 25–45%.',
      targets: { sensitivity: [95, 99], specificity: [70, 99], threshold: [25, 45] },
    },
    {
      title: 'Routine Chest X-Ray — Balanced',
      // source: AUC/ROC balanced operating point — equal weighting of FP and FN
      goal: 'Balance sensitivity 80–90% and specificity 80–90% with a central threshold (45–55%).',
      targets: { sensitivity: [80, 90], specificity: [80, 90], threshold: [45, 55] },
    },
    {
      title: 'High-Specificity Confirmatory Test',
      // source: Clinical decision support — confirmatory tests favour high specificity
      goal: 'Raise specificity ≥ 95% (fewer false alarms) with sensitivity ≥ 75%, threshold 50–70%.',
      targets: { sensitivity: [75, 99], specificity: [95, 99], threshold: [50, 70] },
    },
  ],
};
