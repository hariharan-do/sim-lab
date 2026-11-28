// Helper to create crisp, offline-safe pastel placeholder SVG images
const makePlaceholder = (label, bg, accent) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340">
    <rect width="600" height="340" rx="28" fill="${bg}"/>
    <circle cx="110" cy="90" r="64" fill="${accent}" opacity="0.35"/>
    <circle cx="500" cy="260" r="85" fill="${accent}" opacity="0.28"/>
    <rect x="170" y="105" width="260" height="130" rx="24" fill="#ffffff" opacity="0.85"/>
    <text x="300" y="178" font-family="Nunito, Arial, sans-serif" font-size="20" font-weight="800" fill="#334155" text-anchor="middle">${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const ENGINE_STYLE = {
  MatchSort: { bg: '#FFE8DF', accent: '#FF8E6B', theme: 'peach', icon: 'Code2' },
  Timeline: { bg: '#EDE8FF', accent: '#9D84FF', theme: 'lavender', icon: 'Clock' },
  TraceChain: { bg: '#FFE8DF', accent: '#FB7185', theme: 'peach', icon: 'ShieldAlert' },
  BlockBuilder: { bg: '#DCF7EC', accent: '#34D399', theme: 'mint', icon: 'Blocks' },
  SliderSim: { bg: '#E0F1FF', accent: '#55AFFF', theme: 'sky', icon: 'SlidersHorizontal' },
  SpotProblem: { bg: '#FFF3D6', accent: '#FBBF24', theme: 'butter', icon: 'SearchCheck' },
  Custom: { bg: '#FFF3D6', accent: '#FBBF24', theme: 'butter', icon: 'Table2' },
};

const defineGame = (id, title, description, category, engine, playable = false) => {
  const style = ENGINE_STYLE[engine] || ENGINE_STYLE.MatchSort;
  return {
    id,
    title,
    description,
    category,
    engine,
    playable,
    image: makePlaceholder(title.slice(0, 22), style.bg, style.accent),
    icon: style.icon,
    theme: style.theme,
  };
};

/**
 * Central catalog of all 48 Sim Lab simulations.
 * Only built games have playable: true; the rest display "Coming soon".
 */
export const games = [
  // --- MatchSort (8) ---
  defineGame('programming-vocab', 'Programming Vocabulary', 'Match variable, loop, function, algorithm to code examples.', 'Programming', 'MatchSort', true),
  defineGame('database-terms', 'Database Terms', 'Match table, row, column, key, query to definitions.', 'Data & Tools', 'MatchSort', true),
  defineGame('internet-jargon', 'Internet Jargon', 'Sort HTTP, URL, IP, DNS, TLS terms into their protocol layer.', 'Networking & Web', 'MatchSort', true),
  defineGame('buses-interfaces', 'Buses and Interfaces', 'Connect data, address, control buses to system components.', 'Systems & Hardware', 'MatchSort', true),
  defineGame('haptic-glove', 'The Haptic Feedback Glove', 'Map tactile sensors to vibration actuators.', 'Systems & Hardware', 'MatchSort', true),
  defineGame('cyberbullying', 'Cyberbullying Prevention', 'Identify cyberbullying types and choose the right upstander response.', 'Security & Ethics', 'MatchSort', true),
  defineGame('privacy-settings', 'Privacy Settings Mastery', 'Set the right privacy options for given scenarios.', 'Security & Ethics', 'MatchSort', true),
  defineGame('os-process', 'Process Management in OS', 'Match process states and scheduler terms.', 'Systems & Hardware', 'MatchSort', true),

  // --- Timeline (11) ---
  defineGame('mccarthy', 'McCarthy', 'Place key AI milestones on a timeline.', 'Computing History', 'Timeline', true),
  defineGame('minsky', 'Marvin Minsky', "Place Minsky's milestones on a timeline.", 'Computing History', 'Timeline', true),
  defineGame('bengio', 'Yoshua Bengio', 'Place deep learning breakthroughs on a research timeline.', 'AI & ML', 'Timeline', true),
  defineGame('hinton', 'Geoffrey Hinton', 'Sequence backpropagation and deep learning milestones.', 'AI & ML', 'Timeline', true),
  defineGame('dwork', 'Cynthia Dwork', 'Arrange differential privacy research milestones.', 'Security & Ethics', 'Timeline', true),
  defineGame('languages', 'Evolution of Modern Languages', 'Place FORTRAN, C, Python, Java, and Rust by first release on a timeline.', 'Computing History', 'Timeline', true),
  defineGame('ai-growth', 'Advanced AI Growth', 'Trace exponential growth of AI model parameters over decades.', 'AI & ML', 'Timeline', true),
  defineGame('analytical-engine', 'The Analytical Engine', 'Sequence punched card operations on Babbage’s engine.', 'Computing History', 'Timeline', true),
  defineGame('zuse-z3', 'The Zuse Z3', 'Feed punched film instructions and trace binary arithmetic.', 'Computing History', 'Timeline', true),
  defineGame('protocols', 'Protocols in Networking', 'Route an HTTP request through the network layers and back up to the receiving application.', 'Networking & Web', 'Timeline', true),
  defineGame('theatre', 'Computing in Theatre Production', 'Route lighting, sound, and cue systems to the right part of a theatre production.', 'Systems & Hardware', 'Timeline', true),

  // --- TraceChain (6) ---
  defineGame('equifax', 'The Equifax Data Breach', 'Trace the missed patches that exposed 147 million records.', 'Security & Ethics', 'TraceChain', true),
  defineGame('wannacry', 'The WannaCry Ransomware Attack', 'Trace how WannaCry exploited EternalBlue to encrypt hospital files.', 'Security & Ethics', 'TraceChain', true),
  defineGame('solarwinds', 'The SolarWinds Supply Chain Hack', 'Trace how a poisoned update reached customers and enabled follow-on attacks.', 'Security & Ethics', 'TraceChain', true),
  defineGame('cambridge', 'The Cambridge Analytica Scandal', 'Trace how Facebook data was harvested to target voters.', 'Security & Ethics', 'TraceChain', true),
  defineGame('vw-emissions', 'Volkswagen Emissions Cheat', 'Trace how defeat-device code detected tests and switched modes.', 'Security & Ethics', 'TraceChain', true),
  defineGame('computing-project', 'Computing Project', 'Design a cyber-safety system combining all tools.', 'Security & Ethics', 'TraceChain', true),

  // --- BlockBuilder (11, including custom Spreadsheet) ---
  defineGame('java-overview', 'Java Overview', 'Assemble class, method, variable blocks into a valid program.', 'Programming', 'BlockBuilder', true),
  defineGame('web-developer', 'Meet the Web Developer!', 'Build a page layout with HTML, CSS, JS blocks.', 'Networking & Web', 'BlockBuilder', true),
  defineGame('db-intro', 'Introduction to Databases', 'Build a schema by placing tables and linking them.', 'Data & Tools', 'BlockBuilder', true),
  defineGame('db-apps', 'Database Intro with Apps', 'Build a SELECT query from filter, sort, column blocks.', 'Data & Tools', 'BlockBuilder', true),
  defineGame('spreadsheet', 'Spreadsheet Software Essentials', 'Write formulas to sort, filter, and calculate a grade sheet.', 'Data & Tools', 'Custom', true),
  defineGame('arrays-lists', 'Arrays and Lists', 'Build an array, access by index, and remove duplicates.', 'Programming', 'BlockBuilder', true),
  defineGame('conditions', 'Conditions in Python and Java', 'Build if/else logic blocks for given conditions.', 'Programming', 'BlockBuilder', true),
  defineGame('motherboards', 'Motherboards', 'Seat CPU, RAM, and expansion cards into the correct slots.', 'Systems & Hardware', 'BlockBuilder', true),
  defineGame('gantt', 'Project Management Software', 'Build a Gantt chart by placing tasks on timeline positions.', 'Data & Tools', 'BlockBuilder', true),
  defineGame('boolean', 'Boolean Algebra Fundamentals', "Simplify expressions with AND, OR, NOT, and De Morgan's laws.", 'Foundations', 'BlockBuilder', true),
  defineGame('quantum', 'Quantum Computing Basics', 'Build qubit circuits and observe superposition and entanglement.', 'Foundations', 'BlockBuilder', true),

  // --- SliderSim (9) ---
  defineGame('vr-headset', 'The VR Headset', 'Adjust FOV, refresh rate, and IPD to optimise a VR display.', 'Systems & Hardware', 'SliderSim', true),
  defineGame('physics', 'Simulations in Physics', 'Adjust gravity and mass, run the simulation, and record results.', 'Foundations', 'SliderSim', true),
  defineGame('octal-hex', 'Octal and Hex Conversions', 'Step through base-8/16 conversions with place-value animation.', 'Foundations', 'SliderSim', true),
  defineGame('sorting', 'Sorting Algorithms', 'Watch and drive bubble and selection sort on bar columns.', 'Programming', 'SliderSim', true),
  defineGame('neural-nets', 'Neural Networks Introduction', 'Connect neurons layer by layer and watch the network.', 'AI & ML', 'SliderSim', true),
  defineGame('ai-healthcare', 'AI in Healthcare', 'Feed scan images to a diagnostic model and interpret output.', 'AI & ML', 'SliderSim', true),
  defineGame('ai-disease', 'AI in Disease Prediction', 'Feed patient data to a risk model and interpret output.', 'AI & ML', 'SliderSim', true),
  defineGame('algorithm-artist', 'Meet the Algorithm Artist!', 'Compose generative art by setting algorithm parameters.', 'Programming', 'SliderSim', true),
  defineGame('ar-glasses', 'The AR Glasses', 'Overlay digital tags onto real-world objects using GPS and camera data.', 'Systems & Hardware', 'SliderSim', true),

  // --- SpotProblem (3) ---
  defineGame('web-safety', 'Web Browsing and Safety', 'Spot phishing, unsafe URLs, and unverified certificates.', 'Security & Ethics', 'SpotProblem', true),
  defineGame('content-creation', 'Responsible Content Creation', 'Review posts for copyright, misinformation, and consent.', 'Security & Ethics', 'SpotProblem', true),
  defineGame('debugging', 'Debugging Techniques', 'Find syntax, runtime, and logic bugs in a broken Python program.', 'Programming', 'SpotProblem', true),
];
