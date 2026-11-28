export default {
  instructions:
    'Build a valid Gantt chart by placing project tasks in the correct phase order, then click Generate Chart.',
  bankTitle: 'Project Tasks',
  fileName: 'project_plan.gantt',
  runLabel: 'Generate Chart',
  successMessage: 'Gantt chart generated! All phases are in dependency order.',
  orderHint: 'Hint: Requirements → Design → Implementation → Testing → Deployment → Review.',
  outputTitle: 'Chart Preview',
  outputPreview: 'Week  1-2: Requirements gathering ████\nWeek  3-4: System design         ████\nWeek  5-9: Implementation         ████████\nWeek 9-10: Testing & QA           ████\nWeek   11: Deployment             ██\nWeek   12: Post-launch review     ██',
  blocks: [
    {
      id: 'requirements',
      label: 'Requirements',
      // source: PMBOK Guide 7th Ed. — Project Initiation & Requirements Gathering Phase
      code: 'TASK: Requirements Gathering\n  Duration: Weeks 1–2\n  Output:   Specification Document',
      badge: 'bg-peach-200 text-orange-950',
    },
    {
      id: 'design',
      label: 'System Design',
      // source: PMBOK — Design phase depends on approved requirements
      code: 'TASK: System Design\n  Duration: Weeks 3–4\n  Depends:  Requirements ✓',
      badge: 'bg-lavender-200 text-indigo-950',
    },
    {
      id: 'implementation',
      label: 'Implementation',
      // source: Software Development Lifecycle — coding phase after design sign-off
      code: 'TASK: Implementation (Coding)\n  Duration: Weeks 5–9\n  Depends:  Design ✓',
      badge: 'bg-skytoy-200 text-sky-950',
    },
    {
      id: 'testing',
      label: 'Testing & QA',
      // source: ISTQB Foundation Level — testing begins after implementation
      code: 'TASK: Testing & Quality Assurance\n  Duration: Weeks 9–10\n  Depends:  Implementation ✓',
      badge: 'bg-amber-200 text-amber-950',
    },
    {
      id: 'deployment',
      label: 'Deployment',
      // source: DevOps / ITIL — deployment after testing sign-off
      code: 'TASK: Deployment\n  Duration: Week 11\n  Depends:  Testing ✓',
      badge: 'bg-mint-200 text-emerald-950',
    },
    {
      id: 'review',
      label: 'Post-Launch Review',
      // source: PMBOK — Project closure and lessons-learned review
      code: 'TASK: Post-Launch Review\n  Duration: Week 12\n  Depends:  Deployment ✓',
      badge: 'bg-peach-200 text-orange-950',
    },
  ],
};
