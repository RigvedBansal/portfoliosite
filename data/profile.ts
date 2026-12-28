export const profile = {
  name: 'Rigved Bansal',
  city: 'Mumbai, India',
  site: 'https://rigvedkbansal.com',
  email: 'rigvedkbansal@gmail.com',
  socials: [
    ['GitHub', 'https://github.com/RigvedBansal'],
    ['LinkedIn', 'https://linkedin.com/in/rigvedbansal'],
  ],
  intro: 'Second-year at BITS Pilani working across finance, strategy and technology.',
  studies:
    'I’m pursuing a dual degree at BITS Pilani, a B.E. in Mathematics and Computing and an M.Sc. in Chemistry.',
  otherWork: 'Flicksy',
} as const

export const roles = [
  {
    date: '2026-12',
    start: 'Dec 2026',
    company: 'Leapath',
    title: 'Founder’s Office Intern · GTM & Strategy',
    body: 'I work on go-to-market strategy for an AI placement-readiness platform sold to university career services teams.',
  },
  { date: '2026-10', start: 'Oct 2026', company: '180DC', title: 'Associate Consultant' },
  {
    date: '2026-07',
    start: 'Jul 2026',
    company: 'BITS Pilani Consulting Club',
    title: 'Senior Associate',
    body: 'I direct the HoardSpace live project, a competitive analysis of the out-of-home advertising marketplace.',
  },
] as const

export const facts = [
  ['02', 'Degrees in progress'],
  [String(roles.length).padStart(2, '0'), 'Current roles'],
  ['2030', 'Graduating class'],
  ['FRM I', 'Part I candidate'],
] as const

export const principles = [
  [
    'Start with the decision.',
    'What would I do differently if I knew the answer? If I can’t say, I’m asking the wrong question.',
  ],
  [
    'Check the assumption.',
    'When a result looks good, I change the input I trust least and see what still holds.',
  ],
  [
    'Build the smallest useful thing.',
    'I’d rather put one working tool in someone’s hands and watch what they do with it.',
  ],
] as const
