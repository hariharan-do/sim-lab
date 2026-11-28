export default {
  instructions:
    'Trace the Cambridge Analytica data-harvesting chain by linking each card to the right stage.',
  lesson:
    'Tight API permission scopes, explicit opt-in consent for third-party data sharing, and regular third-party app audits prevent unauthorised harvesting at scale.',
  steps: [
    {
      id: 'quiz-app',
      stage: 'Data Collection',
      // source: UK ICO Investigation Report 2018; US Senate Commerce Committee Hearing 2018
      title: '"thisisyourdigitallife" Personality Quiz App',
      detail: 'A Facebook app paid ~270,000 users to take a quiz, secretly harvesting their data and their friends\' data via Facebook\'s Graph API.',
    },
    {
      id: 'friend-harvesting',
      stage: 'API Exploitation',
      // source: Facebook Graph API v1 — friend-data permissions (deprecated after 2015)
      title: 'Graph API Friend-Data Loophole',
      detail: 'Facebook\'s API allowed apps to collect data on friends of consenting users without those friends\' knowledge — exposing up to 87 million profiles.',
    },
    {
      id: 'transfer',
      stage: 'Unauthorised Transfer',
      // source: ICO report & New York Times/Observer investigation March 2018
      title: 'Data Transferred to Cambridge Analytica',
      detail: 'The researcher sold the dataset to Cambridge Analytica, violating Facebook\'s platform policies.',
    },
    {
      id: 'profiling',
      stage: 'Psychographic Profiling',
      // source: Cambridge Analytica whistleblower Christopher Wylie testimony 2018
      title: 'OCEAN Model Voter Micro-Targeting',
      detail: 'Cambridge Analytica built psychographic profiles and used them to target political ads in the 2016 US election.',
    },
    {
      id: 'exposure',
      stage: 'Public Disclosure',
      // source: The Observer / New York Times — March 17–18, 2018 investigative reports
      title: 'Whistleblower Exposes the Scandal',
      detail: 'Christopher Wylie went public in 2018, triggering global investigations, GDPR discussions, and a $5 B FTC fine for Facebook.',
    },
  ],
};
