export default {
  instructions:
    'Tune the patient risk model\'s feature weights and decision threshold to match the clinical target.',
  readoutTitle: 'Risk Prediction Model',
  sliders: [
    {
      id: 'ageWeight',
      label: 'Age Feature Weight',
      unit: '',
      min: 0,
      max: 10,
      step: 1,
      defaultValue: 5,
    },
    {
      id: 'bmiWeight',
      label: 'BMI Feature Weight',
      unit: '',
      min: 0,
      max: 10,
      step: 1,
      defaultValue: 5,
    },
    {
      id: 'threshold',
      label: 'Risk Threshold (%)',
      unit: '%',
      min: 10,
      max: 70,
      step: 5,
      defaultValue: 30,
    },
  ],
  computeMetrics: ({ ageWeight, bmiWeight, threshold }) => {
    // source: Framingham Heart Study risk model — age and BMI are significant predictors
    const totalW  = ageWeight + bmiWeight || 1;
    const ageShare = Math.round((ageWeight / totalW) * 100);
    const bmiShare = Math.round((bmiWeight / totalW) * 100);
    const flagged  = Math.round(100 - threshold * 1.1);
    const balanced = threshold >= 25 && threshold <= 45 && ageWeight >= 4 && bmiWeight >= 3;
    return {
      statusLabel: balanced ? 'Well Calibrated' : threshold < 20 ? 'Too Many Flags' : 'Under-detecting',
      summary: `Age ${ageShare}% weight | BMI ${bmiShare}% weight | flags ${flagged}% of patients`,
      bars: [
        { label: 'Age Influence',    value: ageShare, max: 100, display: `${ageShare}%`,  color: 'bg-peach-400' },
        { label: 'Patients Flagged', value: flagged,  max: 100, display: `${flagged}%`,   color: 'bg-lavender-400' },
      ],
    };
  },
  challenges: [
    {
      title: 'Diabetes Early Warning',
      // source: ADA 2023 Standards of Care — balanced BMI and age weighting for type-2 risk
      goal: 'Age weight 5–8, BMI weight 6–10, threshold 20–35% to flag moderate-risk patients.',
      targets: { ageWeight: [5, 8], bmiWeight: [6, 10], threshold: [20, 35] },
    },
    {
      title: 'Cardiovascular High-Risk Screening',
      // source: Framingham Heart Study — age heavily weighted for CVD risk
      goal: 'Increase age weight ≥ 7 (age dominates CVD risk), BMI 4–7, threshold 30–50%.',
      targets: { ageWeight: [7, 10], bmiWeight: [4, 7], threshold: [30, 50] },
    },
    {
      title: 'Obesity-Linked Risk',
      // source: WHO global obesity report — BMI is primary predictor for metabolic syndrome
      goal: 'Raise BMI weight ≥ 8 (obesity dominates), age 3–6, threshold 25–45%.',
      targets: { ageWeight: [3, 6], bmiWeight: [8, 10], threshold: [25, 45] },
    },
  ],
};
