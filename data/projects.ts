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
      'I’m leading seven students through a six-week study of outdoor advertising marketplaces to decide what HoardSpace should pilot first.',
    sections: [
      {
        title: 'The brief',
        text: 'HoardSpace wants to know where it can compete in out-of-home and digital out-of-home advertising. The useful question for the client is which gap is worth testing, what it would take to run a pilot and how much impact to expect.',
      },
      {
        title: 'My role',
        text: 'I wrote the project vision document that the club approved. It spells out who owns each part of the work, who makes decisions and how junior associates can resolve disagreements. I’m responsible for the client relationship, the team and the timeline.',
      },
      {
        title: 'The six-week plan',
        text: 'Each milestone feeds the next decision. The final handover will include a recommendation, an implementation plan and a quantified estimate of the expected impact.',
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
      'One tool for course files, deadlines, exam seats and calendar updates at BITS. A student can set it up on a free account without my help.',
    sections: [
      {
        title: 'The problem',
        text: 'At BITS, a course file, an exam seat and a course evaluation can each live in a different system. Even after you find the right email, you still have to put the date in your calendar.',
      },
      {
        title: 'What I built',
        text: 'I built CampusKit to handle those routines across the systems students already use.',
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
      'Drop a link in the group chat. Everyone votes privately on up to ten films. Flicksy picks one nobody vetoed, ideally before dinner.',
    sections: [
      {
        title: 'The problem',
        text: 'A film can win the most votes and still be the one someone refuses to watch. I wanted the group to agree on a film before dinner, without making everyone sign up for another app.',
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
      'I planned how shoppers would find products and how the NOSH team could keep its direct-to-consumer store up to date.',
    sections: [
      {
        title: 'The brief',
        text: 'NOSH needed a plan for selling directly to customers. The store also had to be manageable by the brand’s own team once the consulting engagement ended.',
      },
      {
        title: 'What I planned',
        text: 'I worked through the store from both sides, starting with how a customer finds an item and ending with how someone at NOSH keeps that item up to date.',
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
        text: 'I put the navigation, product page design and update process together in the storefront plan. Keeping the maintenance steps alongside the design gave NOSH a way to manage routine changes without calling a consultant.',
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
      'I turned ProPlant’s storefront requirements into a build and launch proposal. We’re reviewing it with the client through February.',
    sections: [
      {
        title: 'The brief',
        text: 'ProPlant had a set of requirements for a proposed online store. The next decision was what to build and how to take it live.',
      },
      {
        title: 'What I wrote',
        text: 'I translated the requirements into a direct-to-consumer storefront proposal covering the build and the launch. It gives the team and the client a common plan to review.',
      },
      {
        title: 'Where it stands',
        text: 'The proposal is under review. The engagement continues through February, with two regular checks.',
        points: [
          ['Every week', 'Review the proposal and progress with the client.'],
          ['Every two weeks', 'Identify blockers that could hold up the build or launch.'],
        ],
      },
    ],
    metrics: { outcome: null }, // TODO: Record measured outcomes only once available.
  },
]
