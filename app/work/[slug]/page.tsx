import { pageMeta } from '@/lib/metadata'
import { ProjectObject } from '@/components/Objects'
import { Arrow } from '@/components/Arrow'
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
  return pageMeta(await getProject(props))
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
          <div className="project-role">
            {p.role} · {p.status}
          </div>
          <p>{p.description}</p>
          {p.links?.map(
            (link) =>
              link.href && (
                <a className="pill mt-7" href={link.href} key={link.label}>
                  {link.label}
                  <Arrow />
                </a>
              ),
          )}
        </div>
        <ProjectObject id={p.slug} />
      </div>
      <div className="my-16">
        {p.sections.map(({ title, text, points }) => (
          <section key={title} className="split py-10 border-t border-rule">
            <h2>{title}</h2>
            <div>
              <p>{text}</p>
              {points && (
                <dl className="details">
                  {points.map(([label, info]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{info}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </section>
        ))}
      </div>
      <Link href={'/work/' + next.slug} className="pill">
        Next project &nbsp; {next.title} <Arrow />
      </Link>
    </main>
  )
}
