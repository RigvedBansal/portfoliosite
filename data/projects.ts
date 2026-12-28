import type { ObjectId } from '@/components/Objects'

export type Project = {
  slug: ObjectId
  title: string
  category: string
  description: string
  problem: string
  action: string
  result: string
  metric: number | null
  links?: { label: string; href: string | null }[]
}

export const projects: readonly Project[] = [
  {
    slug: 'campuskit',
    title: 'CampusKit',
    category: 'Open source',
    description: 'An open-source tool that automates academic tasks at BITS.',
    problem: 'Which parts of academic life at BITS should a student only have to do once?',
    action:
      'I built CampusKit to automate recurring academic tasks. I made the code open source and built a Cloudflare connector.',
    result:
      'CampusKit is live on the web. Students can use the site directly, and developers can work with the source code and connector.',
    metric: null, // TODO: Verified usage, if available.
    links: [
      { label: 'Live site', href: null }, // TODO: Add when ready.
      { label: 'Source', href: null }, // TODO: Add when ready.
      { label: 'Cloudflare connector', href: null }, // TODO: Add when ready.
    ],
  },
  {
    slug: 'nifty-50',
    title: 'NIFTY 50',
    category: 'Quantitative research',
    description: 'A backtest of a volatility-targeting strategy for the NIFTY 50.',
    problem:
      'A fixed investment in an index can carry very different levels of risk over time. What happens when you vary exposure to target a level of volatility?',
    action:
      'I backtested a volatility-targeting strategy on the NIFTY 50. The rule takes less exposure when estimated volatility rises and more when it falls.',
    result:
      'The backtest provides a historical test of that sizing rule. The question to ask of the results is how closely realised volatility tracked the target.',
    metric: null, // TODO: Verified target, test period and realised volatility.
  },
  {
    slug: 'hoardspace',
    title: 'HoardSpace',
    category: 'Competitive analysis',
    description: 'A look at the market for out-of-home advertising.',
    problem:
      'Where does HoardSpace fit among the marketplaces that connect advertisers with owners of outdoor advertising space?',
    action:
      'I direct the HoardSpace live project at the BITS Pilani Consulting Club. My work focuses on comparing competitors in out-of-home advertising.',
    result: 'The project brings those competitors together in one market analysis for HoardSpace.',
    metric: null, // TODO: Verified competitor count.
  },
  {
    slug: 'nosh',
    title: 'NOSH',
    category: 'Commerce',
    description: 'A direct-to-consumer storefront for NOSH.',
    problem:
      'How can NOSH present its products and sell directly to customers through its own storefront?',
    action:
      'I built the online storefront for NOSH, bringing product discovery and the path to purchase together.',
    result: 'The deliverable was a working direct-to-consumer storefront for NOSH.',
    metric: null, // TODO: Verified post-launch figures, if available.
  },
  {
    slug: 'proplant',
    title: 'ProPlant',
    category: 'Launch strategy',
    description: 'A proposal for taking ProPlant direct to consumers.',
    problem: 'What would it take for ProPlant to reach customers directly?',
    action:
      'I put together a direct-to-consumer launch proposal for ProPlant, framing the route from the brand to its first customers.',
    result:
      'The proposal gives ProPlant a launch plan to evaluate before committing to a direct sales channel.',
    metric: null, // TODO: Verified outcome, if the proposal is implemented.
  },
]
