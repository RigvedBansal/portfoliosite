import { pageMeta } from '@/lib/metadata'
import Link from 'next/link'
import { Assignment } from '@/components/Assignment'
import { Playground } from '@/components/Playground'
import { Sculpture } from '@/components/Sculpture'
import { ProjectObject } from '@/components/Objects'
import { Arrow } from '@/components/Arrow'
import { Entry, Reading } from '@/components/Motion'
import { Work } from '@/components/Work'
import { principles, profile, roles, education, skills } from '@/data/profile'
import { projects, type Project } from '@/data/projects'

export const metadata = pageMeta()

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <div className="small">{project.status}</div>
      <h3>{project.title}</h3>
      <div className="project-role">{project.role}</div>
      <p>{project.description}</p>
      <div className="object">
        <ProjectObject id={project.slug} />
      </div>
      <div className="project-actions">
        <Link
          href={'/work/' + project.slug}
          className="case-link"
          aria-label={'Read the ' + project.title + ' case study'}
        >
          Read case study <Arrow />
        </Link>
        {project.links?.map(
          (link) =>
            link.href && (
              <a href={link.href} key={link.label} className="live-link">
                {link.label} <Arrow />
              </a>
            ),
        )}
      </div>
    </article>
  )
}

export default function Home() {
  return (
    <main id="main">
      <Playground />
      <section className="about wrap" id="about">
        <div className="small location">{profile.city} · Pilani during term</div>
        <h2>
          About <em>me</em>
        </h2>
        <Reading text={profile.bio} />
        <div className="relic-window">
          <Sculpture />
        </div>
        <div className="education">
          {education.map((study) => (
            <div key={study.school} className="education-row">
              <div>
                <h3>{study.school}</h3>
                <p>{study.details}</p>
              </div>
              <div className="study-score">
                <strong>{study.score}</strong>
                <span>{study.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="experience" className="panel light">
        <div className="wrap">
          <h2>Experience</h2>
          <ol className="assignments">
            {roles.map((role, i) => (
              <Assignment role={role} index={i} key={role.company} />
            ))}
          </ol>
        </div>
      </section>
      <section id="work" className="panel dark">
        <div className="wrap">
          <h2>
            Selected <em>work</em>
          </h2>
          <Work
            items={projects.map((project) => ({
              slug: project.slug,
              group: project.group,
              card: <ProjectCard project={project} />,
            }))}
          />
        </div>
      </section>
      <section id="thinking" className="wrap">
        <h2>
          How I <em>work</em>
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {principles.map(([title, text], i) => (
            <Entry key={title} delay={i * 100}>
              <b className="small">0{i + 1}</b>
              <h3>{title}</h3>
              <p>{text}</p>
            </Entry>
          ))}
        </div>
        <dl id="skills" className="skills">
          {skills.map(([name, description]) => (
            <div key={name}>
              <dt className="small">{name}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  )
}
