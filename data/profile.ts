export const profile = {
  name: 'Rigved Bansal',
  fullName: 'Rigved Kamlesh Bansal',
  city: 'Mumbai, India',
  site: 'https://rigvedkbansal.com',
  email: 'rigvedkbansal@gmail.com',
  socials: [
    ['GitHub', 'https://github.com/RigvedBansal'],
    ['LinkedIn', 'https://linkedin.com/in/rigved-kamlesh-bansal'],
  ],
  intro:
    'Second-year at BITS Pilani building go-to-market for an AI education platform, running consulting engagements, and shipping products on the side.',
  bio: 'I’m Rigved Kamlesh Bansal. Mumbai is home, and I spend term time in Pilani. I wrote the go-to-market strategy Leapath works from. I lead a team of seven on HoardSpace. On the side, I built CampusKit to keep up with coursework and Flicksy to settle movie night.',
  tagline: 'Go-to-market, consulting and products',
} as const

export const education = [
  {
    school: 'BITS Pilani',
    date: 'Class of 2030',
    details:
      'Second year of a five-year dual degree. B.E. Mathematics and Computing and M.Sc. Chemistry.',
    score: '8.19 CGPA',
  },
  {
    school: 'Apeejay School, Nerul',
    date: '2022',
    details: 'CBSE Class X · Navi Mumbai',
    score: '91.8%',
  },
] as const

export const skills = [
  ['Strategy', 'Go-to-market strategy, market and competitor research, deck building'],
  ['Finance', 'Financial analysis and modelling. Cleared FRM Part I in August 2026.'],
  ['Tools', 'Python, C++, LaTeX, Google Sheets and Excel'],
] as const

type Role = {
  start: string | null
  end?: string
  period: string
  company: string
  title: string
  body?: string
  work?: { name: string; slug: string }[]
}

export const roles: readonly Role[] = [
  {
    start: '2026-12',
    end: '2027-02',
    period: 'Dec 2026 – Feb 2027',
    company: 'Leapath',
    title: 'Founder’s Office Intern, GTM & Strategy · Remote',
    body: 'Leapath sells an AI placement-readiness platform to university career services teams. I work directly with the founder to define our ideal customer profile and write our positioning and messaging. I wrote the GTM strategy document the company uses. I own the funnel metrics and bring market and competitor research to our weekly strategy and domain selection calls.',
  },
  {
    start: '2026-07',
    period: 'Jul 2026 – Present',
    company: 'BITS Pilani Consulting Club',
    title: 'Senior Associate',
    body: 'I joined as a Junior Associate and was promoted the same year. I run client engagements, take responsibility for what we send to clients and train junior associates by reviewing their work. As project director for HoardSpace, I manage the client relationship, the team and the six-week schedule.',
    work: [
      { name: 'HoardSpace', slug: 'hoardspace' },
      { name: 'ProPlant', slug: 'proplant' },
    ],
  },
  {
    start: '2026-10',
    period: 'Oct 2026 – Present',
    company: '180 Degrees Consulting',
    title: 'Associate Consultant',
    body: 'I was one of six associates selected on campus from roughly 1,200 applicants. For NOSH, I planned how customers would browse the store and how the team would keep it up to date after handover.',
    work: [{ name: 'NOSH', slug: 'nosh' }],
  },
  {
    start: '2026-08',
    end: '2026-12',
    period: 'Aug – Dec 2026',
    company: 'BITS Pilani',
    title: 'Undergraduate Teaching Assistant',
  },
  {
    start: null, // TODO: Confirm the dates of the Srajan role.
    period: 'Earlier',
    company: 'Srajan',
    title: 'Technical Associate',
    body: 'I built the school website and its digital platforms.',
  },
]

export const facts = [
  ['1 of 6', 'Selected by 180DC from ~1,200'],
  ['7', 'Students I lead on HoardSpace'],
  ['2', 'Live products I built'],
  ['FRM I', 'Cleared August 2026'],
] as const

export const principles = [
  [
    'Ship this week.',
    'I’d rather put a working tool in someone’s hands on Friday than spend another month guessing what they need.',
  ],
  [
    'Assume it’s day one.',
    'A student should be able to set up CampusKit without messaging me. A friend should be able to vote on Flicksy without creating an account.',
  ],
  [
    'Own the follow-up.',
    'If I lead the project, the timeline, the client call and the first review of a junior’s draft are my job.',
  ],
] as const

export const transmissions = [
  'Fear is the mind-killer. #REF! is a close second.',
  'The spice must flow. So must the cash.',
  'One group chat. One film. As it was written.',
  'I walked without rhythm. My Excel model still broke.',
] as const
