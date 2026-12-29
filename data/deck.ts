import { education, principles, profile, roles, skills } from './profile'
import { projects, type Project } from './projects'

type ReaderPage = {
  title: string
  subtitle?: string
  body?: string
  rows?: readonly (readonly [string, string])[]
  bullets?: readonly string[]
  links?: readonly (readonly [string, string])[]
}
type Chapter = {
  id: string
  title: string
  short: string
  art: string
  color: string
  light?: boolean
  intro: string
  pages: ReaderPage[]
}
const projectPages = (group: Project['group']): ReaderPage[] =>
  projects
    .filter((p) => p.group === group)
    .map((p) => ({
      title: p.title,
      subtitle: p.role,
      body: p.description,
      rows: [
        ['Status', p.status],
        ['Focus', p.category],
      ],
      links: [
        ['Read the case study', '/work/' + p.slug] as const,
        ...(p.links ?? []).flatMap((link) => (link.href ? [[link.label, link.href] as const] : [])),
      ],
    }))

export const deck: Chapter[] = [
  {
    id: 'about',
    title: 'About me',
    short: 'About',
    art: 'home',
    color: '#ac520d',
    light: true,
    intro:
      'I study two degrees at BITS Pilani. Somehow, I still found time to automate the boring bits.',
    pages: [
      {
        title: profile.name,
        body: profile.bio,
        rows: [
          ['From', profile.city],
          ['Now in', 'Pilani, Rajasthan during term'],
          ['Studying', 'B.E. Mathematics and Computing with M.Sc. Chemistry, class of 2030'],
        ],
      },
      {
        title: 'Right now',
        bullets: [
          'Working on go-to-market with the founder at Leapath.',
          'Leading seven students on the HoardSpace project.',
          'Reviewing the ProPlant storefront proposal with the client.',
          'Trying to get a whole group to agree on one film. There’s an app for that now.',
        ],
        links: [['Try Flicksy', 'https://flicksy-wheat.vercel.app']],
      },
    ],
  },
  {
    id: 'experience',
    title: 'Work experience',
    short: 'Experience',
    art: 'job',
    color: '#91a48b',
    intro: 'Leapath, two consulting teams and the school website that came before them.',
    pages: roles.map((role) => ({
      title: role.company,
      subtitle: role.title,
      body: role.period,
      bullets: role.body ? [role.highlight, role.body] : [role.highlight],
      links: role.work?.map((w) => [w.name, '/work/' + w.slug] as const),
    })),
  },
  {
    id: 'consulting',
    title: 'Consulting projects',
    short: 'Consulting',
    art: 'consulting',
    color: '#e1a454',
    intro: 'A billboard marketplace and two online stores. Three very different briefs.',
    pages: projectPages('Consulting'),
  },
  {
    id: 'products',
    title: 'Things I built',
    short: 'Products',
    art: 'film',
    color: '#793615',
    light: true,
    intro: 'One app to find my exam seat. Another to end the debate over what to watch.',
    pages: projectPages('Products'),
  },
  {
    id: 'education',
    title: 'Education',
    short: 'Education',
    art: 'books',
    color: '#cfaf73',
    intro: 'Maths, computing and chemistry. Yes, I picked all three.',
    pages: education.map((s) => ({
      title: s.school,
      body: s.details,
      rows: [
        ['Degree', s.date],
        ['CGPA', s.score],
        ['Finance', 'FRM Part I, cleared August 2026'],
      ],
    })),
  },
  {
    id: 'skills',
    title: 'Skills',
    short: 'Skills',
    art: 'tools',
    color: '#b4bda2',
    intro: 'Research, financial models and fitting a week of work onto a single slide.',
    pages: [{ title: 'My toolkit', rows: skills }],
  },
  {
    id: 'rules',
    title: 'How I work',
    short: 'My rules',
    art: 'idea',
    color: '#693d18',
    light: true,
    intro: 'If I need to explain how to install it, I’m still working on it.',
    pages: [{ title: 'My rules', rows: principles }],
  },
  {
    id: 'contact',
    title: 'Get in touch',
    short: 'Contact',
    art: 'mail',
    color: '#d9bb7d',
    intro: 'A question, a project or a film that might survive a group vote?',
    pages: [
      {
        title: 'Your move.',
        body: 'Tell me what you’re working on. Or make the case for a film better than Dune.',
        links: [[profile.email, 'mailto:' + profile.email], ...profile.socials],
      },
    ],
  },
]
export const pages = deck.flatMap((chapter, chapterIndex) =>
  chapter.pages.map((page, number) => ({ chapterIndex, chapter, page, number })),
)
