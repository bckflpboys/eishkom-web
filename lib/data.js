export const tiers = [
  {
    n: 1,
    id: 'gariep',
    apiId: 'stage-1-gariep',
    name: 'Gariep',
    tier: 'Low tier',
    tagline: 'The pocket tutor.',
    blurb: 'Small, quick and offline. Turns a 4 GB phone into a patient maths teacher.',
    origin: 'Gariep Dam',
    params: '2B',
    quant: 'Q4_K_M',
    footprint: '1.3 GB',
    device: '4 GB phones',
    deviceIcon: 'phone',
    status: 'In training',
    accent: '#FFC400',
    bestFor: 'Entry phones · text only',
    speed: 96,
    reach: 100,
    depth: 58,
    capabilities: ['Offline GGUF', 'English + Afrikaans', 'Hint-first tutor', 'Thinking off'],
  },
  {
    n: 2,
    id: 'kendal',
    apiId: 'stage-1-kendal',
    name: 'Kendal',
    tier: 'Mid tier',
    tagline: 'The everyday workhorse.',
    blurb: 'The full tutor with tools, still small enough for the phone already in the bag.',
    origin: 'Kendal Power Station',
    params: '4B',
    quant: 'Q4_K_M',
    footprint: '2.7 GB',
    device: '6 GB phones',
    deviceIcon: 'phone',
    status: 'In training',
    accent: '#2E8B57',
    bestFor: 'Everyday phones · full tools',
    speed: 78,
    reach: 86,
    depth: 84,
    capabilities: ['Offline + API', 'Calculator + board', 'Curriculum search', 'Thinking optional'],
  },
  {
    n: 3,
    id: 'koeberg',
    apiId: 'stage-1-koeberg',
    name: 'Koeberg',
    tier: 'High tier',
    tagline: 'The flagship brain.',
    blurb: 'The same 4B family at full precision, for longer reasoning on bigger screens.',
    origin: 'Koeberg Power Station',
    params: '4B',
    quant: 'Q6_K',
    footprint: '3.6 GB',
    device: 'PC & cloud',
    deviceIcon: 'laptop',
    status: 'In training',
    accent: '#2D6CDF',
    bestFor: 'PC + cloud · flagship quality',
    speed: 52,
    reach: 62,
    depth: 100,
    capabilities: ['Deep reasoning', 'Vision next', 'Full toolset', 'Offline on PC'],
  },
];

export const models = tiers;

export const heroStats = [
  { value: '3', label: 'models, one family' },
  { value: '7', label: 'CAPS subjects' },
  { value: '2', label: 'languages at launch' },
  { value: '4 GB', label: 'minimum phone' },
];

export const ticker = [
  'CAPS GRADES 7–12',
  'ENGLISH + AFRIKAANS',
  'RUNS OFFLINE',
  '4 GB PHONES',
  'ONE QUESTION AT A TIME',
  'BUILT IN SOUTH AFRICA',
  'NO LEARNER DATA REQUIRED',
];

export const subjects = [
  { name: 'Mathematics', grades: 'Gr 7–12', icon: 'calc', color: '#FFC400' },
  { name: 'Mathematical Literacy', grades: 'Gr 10–12', icon: 'chart', color: '#8ED8D2' },
  { name: 'Natural Sciences', grades: 'Gr 7–9', icon: 'flask', color: '#6FD08C' },
  { name: 'Physical Sciences', grades: 'Gr 10–12', icon: 'atom', color: '#6EA8FE' },
  { name: 'Life Sciences', grades: 'Gr 10–12', icon: 'leaf', color: '#C7A0FF' },
  { name: 'English HL + FAL', grades: 'Gr 7–12', icon: 'book', color: '#FF9A6B' },
  { name: 'Afrikaans HL + FAL', grades: 'Gr 7–12', icon: 'language', color: '#F4D35E' },
];

export const realityStats = [
  {
    icon: 'book',
    value: 81,
    suffix: '%',
    label: 'of Grade 4 learners can’t read for meaning',
    source: 'PIRLS 2021',
    fill: 81,
  },
  {
    icon: 'chart',
    value: 389,
    suffix: '',
    label: 'Grade 9 maths score against a 500 midpoint',
    source: 'TIMSS 2019',
    fill: 78,
  },
  {
    icon: 'bolt',
    value: 332,
    suffix: '',
    label: 'days of load shedding in the worst year',
    source: '2023',
    fill: 91,
  },
  {
    icon: 'offline',
    value: 0,
    suffix: '',
    label: 'data needed once the model is on the phone',
    source: 'Offline by design',
    fill: 100,
  },
];

export const nameStory = [
  {
    id: 'gariep',
    icon: 'waves',
    origin: 'Gariep Dam · hydro',
    name: 'Gariep',
    text: 'Water reaches every corner of the country. So should a tutor.',
    tag: '2B · widest reach',
    accent: '#FFC400',
  },
  {
    id: 'kendal',
    icon: 'tower',
    origin: 'Kendal · coal',
    name: 'Kendal',
    text: 'The workhorse that carries the everyday load.',
    tag: '4B · every day',
    accent: '#2E8B57',
  },
  {
    id: 'koeberg',
    icon: 'atom',
    origin: 'Koeberg · nuclear',
    name: 'Koeberg',
    text: 'The densest energy on the grid. The deepest reasoning in the family.',
    tag: '4B Q6 · flagship',
    accent: '#2D6CDF',
  },
];

export const pipeline = [
  { n: '01', icon: 'pencil', title: 'Spec', text: 'The tutor’s rules, written down first.' },
  { n: '02', icon: 'clipboard', title: 'Exam', text: 'Held out. Never trained on.' },
  { n: '03', icon: 'wand', title: 'Generate', text: 'A teacher model writes lessons.' },
  { n: '04', icon: 'check', title: 'Verify', text: 'Code checks every answer.' },
  { n: '05', icon: 'eye', title: 'Review', text: 'A human reads a sample.' },
  { n: '06', icon: 'chip', title: 'Train + ship', text: 'LoRA, eval, export GGUF.' },
];

export const shipBar = [
  { label: 'Exam pass', value: 70, note: 'Held-out CAPS questions' },
  { label: 'Policy', value: 90, note: 'Hints before answers' },
  { label: 'Language', value: 95, note: 'Correct EN + AF terms' },
  { label: 'Tools', value: 90, note: 'Calls only when needed' },
];

export const teachingSteps = [
  {
    n: '01',
    icon: 'target',
    title: 'Read the attempt',
    text: 'Find the misconception in what the learner actually wrote, not in the final answer.',
  },
  {
    n: '02',
    icon: 'chat',
    title: 'Ask, don’t tell',
    text: 'One small question at a time. Then wait for the learner to do the thinking.',
  },
  {
    n: '03',
    icon: 'board',
    title: 'Draw the step',
    text: 'A blackboard makes the move visible: what changed, and why it was allowed.',
  },
  {
    n: '04',
    icon: 'check',
    title: 'Hand it back',
    text: 'The learner takes the next step alone. That is the whole point.',
  },
];

export const principles = [
  {
    icon: 'shield',
    title: 'Never just the answer',
    text: 'Hints come before solutions. The goal is the next problem, not this one.',
  },
  {
    icon: 'language',
    title: 'Bilingual by default',
    text: 'Mirrors English or Afrikaans, with the correct CAPS terms in both.',
  },
  {
    icon: 'offline',
    title: 'Offline by design',
    text: 'No signal, no account and no learner data required to learn.',
  },
  {
    icon: 'users',
    title: 'Teacher in the loop',
    text: 'A study aid that says so. It does not replace a teacher or mark a script.',
  },
];

export const devices = [
  {
    model: 'Gariep',
    icon: 'phone',
    label: '4 GB phone',
    note: 'Fully offline',
    fill: 34,
  },
  {
    model: 'Kendal',
    icon: 'phone',
    label: '6–8 GB phone',
    note: 'Offline + tools',
    fill: 68,
  },
  {
    model: 'Koeberg',
    icon: 'laptop',
    label: 'PC or cloud',
    note: 'Flagship + vision',
    fill: 100,
  },
];

export const tools = [
  {
    name: 'Calculator',
    api: 'calculator',
    icon: 'calc',
    text: 'Checks every sum and shows the result, not just the final answer.',
  },
  {
    name: 'Blackboard',
    api: 'board',
    icon: 'board',
    text: 'Draws one step at a time, with arrows for what changed.',
  },
  {
    name: 'Curriculum search',
    api: 'search_curriculum',
    icon: 'search',
    text: 'Looks up CAPS content instead of inventing facts.',
  },
  {
    name: 'Function plot',
    api: 'plot_function',
    icon: 'chart',
    text: 'Turns an equation into a picture with intercepts and a vertex.',
  },
  {
    name: 'Photo input',
    api: 'vision',
    icon: 'camera',
    text: 'Reads a printed question, confirms it, then teaches. Stage 2.',
  },
  {
    name: 'Cover page',
    api: 'make_cover_page',
    icon: 'wand',
    text: 'Formats a project cover for marking without touching the content.',
  },
];

export const stages = [
  {
    stage: '01',
    name: 'Foundation',
    status: 'In development',
    tone: 'live',
    summary: 'The text tutor: CAPS maths and science, in English and Afrikaans, offline on a 4 GB phone.',
    items: ['Gariep, Kendal + Koeberg', 'Grades 7–12', 'Offline GGUF + cloud API', 'Calculator, board + curriculum search'],
    progress: 65,
  },
  {
    stage: '02',
    name: 'Vision',
    status: 'Next',
    tone: 'next',
    summary: 'Photograph a printed problem. The tutor reads it back, waits for a yes, then teaches.',
    items: ['Photo + page input', 'Read-back confirmation', 'More local languages', 'Stronger Afrikaans eval'],
    progress: 10,
  },
  {
    stage: '03',
    name: 'Classroom',
    status: 'Planned',
    tone: 'later',
    summary: 'Tools for teachers and schools, with privacy-preserving progress and offline sync.',
    items: ['Teacher dashboard', 'School deployment', 'Offline sync', 'Consent-first analytics'],
    progress: 0,
  },
];

export const faqs = [
  {
    q: 'Is this another ChatGPT?',
    a: 'No. Eishkom is a narrow tutor for CAPS school subjects. It asks, hints and checks instead of producing a polished answer and moving on.',
  },
  {
    q: 'Does it need internet?',
    a: 'No. Gariep and Kendal can run fully offline from a local GGUF file. Koeberg can also run behind a cloud API when you want more power.',
  },
  {
    q: 'Which phone do I need?',
    a: 'Gariep targets 4 GB phones with a 1.3 GB footprint. Kendal needs about 2.7 GB and suits 6 GB phones. Koeberg is for PCs and cloud.',
  },
  {
    q: 'Does it replace a teacher?',
    a: 'No. It is a study aid. The app says so, and the tutor refuses to simply complete homework or write an assessment for a learner.',
  },
  {
    q: 'What happens to learner data?',
    a: 'Offline mode sends nothing. Online mode keeps learner conversations out of training unless a parent or school has given written consent, and children’s data is treated as special under POPIA.',
  },
  {
    q: 'When does Stage 1 ship?',
    a: 'Stage 1 is in development. The models, data and evaluation are being built in the open. Join the access list to test a build.',
  },
];

export const services = [
  {
    icon: 'code',
    name: 'Model API',
    text: 'Call a Stage model from your app through a hosted, OpenAI-compatible endpoint.',
    points: ['Per-token pricing', 'Tool calling', 'English + Afrikaans'],
  },
  {
    icon: 'download',
    name: 'On-device',
    text: 'Ship Gariep, Kendal or Koeberg inside your own app so it keeps working offline.',
    points: ['GGUF builds', 'Phone + PC', 'No per-request cost'],
  },
  {
    icon: 'wand',
    name: 'Custom fine-tuning',
    text: 'Adapt a Stage model to your curriculum, language or school network.',
    points: ['Your data stays yours', 'Held-out evaluation', 'Model card + credits'],
  },
];

export const process = [
  { n: '01', title: 'Scope', text: 'Pick the subject, grades and device. Define what “good” means before training.' },
  { n: '02', title: 'Data', text: 'Source it lawfully, verify every answer and keep the exam held out.' },
  { n: '03', title: 'Train', text: 'LoRA on a small model, evaluated on real CAPS questions by language and topic.' },
  { n: '04', title: 'Ship', text: 'Export GGUF for devices or a hosted API, with licences, limits and a model card.' },
];
