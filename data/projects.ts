import type { ObjectId } from '@/components/Objects'

type Section = {
  title: string
  text: string
  points?: readonly (readonly [string, string])[]
}
export type Project = {
  slug: ObjectId
  title: string
  group: 'Consulting' | 'Products'
  category: string
  role: string
  status: string
  description: string
  sections: [Section, Section, Section]
  links?: { label: string; href: string | null }[]
  metrics?: Record<string, number | null>
}

export const projects: readonly Project[] = [
  {
    slug: 'hoardspace',
    title: 'HoardSpace',
    group: 'Consulting',
    category: 'Marketplace strategy',
    role: 'Project Director · BITS Pilani Consulting Club',
    status: 'Jan – Feb 2027',
    description:
      'Who sells the space on a billboard? I’m leading seven students through a six-week study of that market to work out what HoardSpace should try first.',
    sections: [
      {
        title: 'The brief',
        text: 'A list of competitors is easy to put on a slide. The harder part is finding something advertisers need that those competitors don’t offer. We’re looking at both conventional and digital out-of-home advertising.',
      },
      {
        title: 'My role',
        text: 'I wrote the project vision document that the club approved. It spells out who owns each part of the work, who makes decisions and how junior associates can resolve disagreements. I’m responsible for the client relationship, the team and the timeline.',
      },
      {
        title: 'The six-week plan',
        text: 'At handover we owe the client a recommendation, a plan to put it into practice and an estimate of the impact. Here’s how we get there.',
        points: [
          ['01 · Research', 'Set the scope and divide the research across the team.'],
          ['02 · Benchmarking', 'Compare how competing marketplaces serve advertisers.'],
          ['03 · Options', 'Identify gaps and narrow the list of opportunities.'],
          ['04 · Pilot', 'Define the first test and what it takes to run it.'],
          ['05 · Impact', 'Estimate the upside and spell out the assumptions behind it.'],
          [
            '06 · Handover',
            'Bring the recommendation, implementation plan and impact estimate to the client.',
          ],
        ],
      },
    ],
  },
  {
    slug: 'campuskit',
    title: 'CampusKit',
    group: 'Products',
    category: 'Academic automation',
    role: 'Founder & builder',
    status: 'Live · Open source',
    description:
      'I built a tool that finds my course files, deadlines and exam seat at BITS. I still have to sit the exam.',
    sections: [
      {
        title: 'The problem',
        text: '“Where’s my exam?” shouldn’t be a research project. At BITS the seating plan lives in one system, course material in another, and evaluation dates can turn up in your inbox.',
      },
      {
        title: 'What I built',
        text: 'I gave CampusKit the legwork across five systems.',
        points: [
          ['Nalanda & StudyDeck', 'Pull course material, announcements and deadlines.'],
          ['AUGSD', 'Look up exam seating and timetables.'],
          ['ERP', 'Carry out tasks in the student portal.'],
          ['BITS mail', 'Sync course evaluations to the student’s calendar.'],
        ],
      },
      {
        title: 'What shipped',
        text: 'My test for the setup was simple. Could a student start with a free account and finish the install without asking me a single question? That’s why I built a guided installation site alongside the Claude plugin and Cloudflare connector. All three are live and open source.',
      },
    ],
    links: [
      { label: 'Live site', href: null }, // TODO: Keep CampusKit URLs blank until requested.
      { label: 'Source', href: null },
      { label: 'Cloudflare connector', href: null },
    ],
    metrics: {
      users: null, // TODO: Confirm users from product analytics.
      installs: null, // TODO: Confirm installs from a first-party source.
    },
  },
  {
    slug: 'flicksy',
    title: 'Flicksy',
    group: 'Products',
    category: 'Group film picker',
    role: 'Founder & builder',
    status: 'Live on Vercel',
    description:
      '“Anything works.” Three suggestions later, apparently nothing works. Flicksy lets friends vote privately and picks a film nobody vetoed.',
    sections: [
      {
        title: 'The problem',
        text: 'The film with the most votes can still be the one someone refuses to watch. So I started with a veto. If we could find one film everyone was willing to watch, we might actually start it before dinner.',
      },
      {
        title: 'Two ways to pick',
        text: 'I built two ways to settle the same argument. Both run in a browser with no accounts or installs.',
        points: [
          [
            'Private vote',
            'Share one link and vote privately on up to ten films. Flicksy returns a film nobody vetoed.',
          ],
          [
            'Movie Battle',
            'For the group that would rather argue out loud, eight films go head-to-head in a single-elimination bracket on one screen.',
          ],
        ],
      },
      {
        title: 'What shipped',
        text: 'Flicksy is live on Vercel. Rooms close after two hours. Names and votes are deleted a day later, so there’s no tracking across rooms. TMDB supplies film details and posters. JustWatch supplies streaming availability in India.',
      },
    ],
    links: [{ label: 'Try Flicksy', href: 'https://flicksy-wheat.vercel.app' }],
  },
  {
    slug: 'nosh',
    title: 'NOSH',
    group: 'Consulting',
    category: 'Storefront planning',
    role: 'Associate Consultant · 180 Degrees Consulting',
    status: 'Storefront plan',
    description:
      'A shopper should find a product. The NOSH team should be able to edit the page without calling a consultant. I planned for both.',
    sections: [
      {
        title: 'The brief',
        text: 'NOSH needed a plan for selling directly to customers. The store also had to be manageable by the brand’s own team once the consulting engagement ended.',
      },
      {
        title: 'What I planned',
        text: 'I mapped the path from the catalogue to a product page, then worked backwards from that page to the person responsible for updating it.',
        points: [
          ['Catalogue', 'Organise products and map out how customers navigate between them.'],
          [
            'Product pages',
            'Design how each product is presented once a customer reaches its page.',
          ],
          [
            'Content updates',
            'Define how the client team would update the catalogue and product pages after handover.',
          ],
        ],
      },
      {
        title: 'The handover',
        text: 'I put the proposed catalogue, navigation and product pages in the plan alongside instructions for making changes. The test was whether the NOSH team could run the store after we left.',
      },
    ],
    metrics: { outcome: null }, // TODO: Confirm whether NOSH launched and measured an outcome.
  },
  {
    slug: 'proplant',
    title: 'ProPlant',
    group: 'Consulting',
    category: 'Launch proposal',
    role: 'BITS Pilani Consulting Club',
    status: 'In progress',
    description:
      'Wanting an online store is the easy bit. I turned ProPlant’s requirements into a proposal for what to build and how to launch it.',
    sections: [
      {
        title: 'The brief',
        text: 'ProPlant wanted to sell directly to customers online. Before anyone started building, the team needed to agree on the scope of the storefront and how it would go live.',
      },
      {
        title: 'What I wrote',
        text: 'I put the build and the launch in one proposal. Now we can review a requirement and talk through what it means for launch in the same conversation.',
      },
      {
        title: 'Where it stands',
        text: 'We’re still working with ProPlant through February. We keep two dates in the calendar.',
        points: [
          ['Every week', 'Review the proposal and progress with the client.'],
          ['Every two weeks', 'Identify blockers that could hold up the build or launch.'],
        ],
      },
    ],
    metrics: { outcome: null }, // TODO: Record measured outcomes only once available.
  },
]
