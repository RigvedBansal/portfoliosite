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
    'I help Leapath sell its AI platform to universities. I also built an app because “I’ll watch anything” is almost always a lie.',
  bio: 'I’m Rigved Kamlesh Bansal. Mumbai is home. I study maths, computing and chemistry in Pilani. Yes, both degrees are on purpose. Checking five different places to keep up with college was less of a choice. That’s why I built CampusKit.',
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
  highlight: string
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
    highlight:
      'I wrote the go-to-market strategy Leapath uses to sell to university career services teams.',
    body: 'We help universities prepare students for placements using AI. I work with the founder on which teams to approach and how to pitch them. I track the funnel and bring competitor research to our weekly strategy calls.',
  },
  {
    start: '2026-07',
    period: 'Jul 2026 – Present',
    company: 'BITS Pilani Consulting Club',
    title: 'Senior Associate',
    highlight:
      'I lead seven students on HoardSpace. When the client asks how it’s going, I’m the one who answers.',
    body: 'I joined as a Junior Associate and was promoted the same year. I run the timeline, review drafts with junior associates and sign off on what we send the client.',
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
    highlight: 'I was one of six associates selected on campus from roughly 1,200 applicants.',
    body: 'My client was NOSH. I planned how a shopper finds a product and how the team changes a product page after we hand it over.',
    work: [{ name: 'NOSH', slug: 'nosh' }],
  },
  {
    start: null, // TODO: Confirm the dates of the Srajan role.
    period: 'Earlier',
    company: 'Srajan',
    title: 'Technical Associate',
    highlight: 'I built the school website and its digital platforms.',
  },
]

export const principles = [
  [
    'Ship this week.',
    'Give someone a working version on Friday. Five minutes of watching them use it beats a month of guessing.',
  ],
  [
    'Make myself redundant.',
    'A student should be able to set up CampusKit without messaging me. A friend should be able to vote on Flicksy without creating an account.',
  ],
  [
    'Do the boring bit.',
    'The timeline, the client call, the first read of a junior’s draft. If I’m leading the project, those are mine.',
  ],
] as const

export const transmissions = [
  'Fear is the mind-killer. #REF! is a close second.',
  'The spice must flow. So must the cash.',
  'One group chat. One film. As it was written.',
  'I walked without rhythm. My Excel model still broke.',
] as const
