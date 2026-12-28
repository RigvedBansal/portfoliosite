import { pageMeta } from '@/lib/metadata'
import { ProjectObject } from '@/components/Objects'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/data/projects'

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))
type Props = { params: Promise<{ slug: string }> }
async function getProject({ params }: Props) {
  const { slug } = await params
  return projects.find((p) => p.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const p = await getProject(props)
  return pageMeta(p)
}
export default async function CaseStudy(props: Props) {
  const p = await getProject(props)
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  return (
    <main id="main" className="wrap study">
      <Link href="/#work" className="small">
        ← Selected work
      </Link>
      <div className="study-title">
        <div>
          <h1>
            {p.title}
            <span>.</span>
          </h1>
          <p>{p.description}</p>
        </div>
        <ProjectObject id={p.slug} />
      </div>
      <div className="my-16">
        {[
          ['The problem', p.problem],
          ['What I did', p.action],
          ['The result', p.result],
        ].map(([heading, text]) => (
          <section key={heading} className="split py-10 border-t border-rule">
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
      <Link href={'/work/' + next.slug} className="pill">
        Next project &nbsp; {next.title} ↗
      </Link>
    </main>
  )
}
