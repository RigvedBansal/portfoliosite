import { pageMeta } from '@/lib/metadata'
import Link from 'next/link'
import Image from 'next/image'
import { Sculpture } from '@/components/Sculpture'
import { ProjectObject } from '@/components/Objects'
import { Arrow } from '@/components/Arrow'
import { Entry, Magnet, Reading, Strip } from '@/components/Motion'
import { Work } from '@/components/Work'
import { facts, principles, profile, roles, education, skills } from '@/data/profile'
import { projects, type Project } from '@/data/projects'

export const metadata = pageMeta()

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project">
      <div className="small">
        <b>0{index + 1}</b> &nbsp; / &nbsp; {project.status}
      </div>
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
      <section className="hero">
        <Image
          className="desert"
          priority
          unoptimized
          src="/desert.webp"
          fill
          alt="Wind lifts sand from the crests of orange dunes beneath a dark sky."
        />
        <h1>{profile.name}</h1>
        <Sculpture />
        <div className="hero-bottom">
          <p>{profile.intro}</p>
          <a className="cue small" href="#facts">
            <Arrow angle={135} />
            Scroll
          </a>
          <Magnet href="#work" className="pill">
            Explore work <Arrow angle={90} />
          </Magnet>
        </div>
      </section>
      <dl className="facts wrap" id="facts">
        {facts.map(([value, label], i) => (
          <Entry key={label} delay={i * 80}>
            <dt className="small">{label}</dt>
            <dd>{value}</dd>
          </Entry>
        ))}
      </dl>
      <section className="about wrap" id="about">
        <div className="small location">{profile.city} · Pilani during term</div>
        <h2>
          About <em>me</em>
        </h2>
        <Reading text={profile.bio} />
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
          <ol>
            {roles.map((role, i) => (
              <li key={role.company}>
                <Entry delay={Math.min(i, 2) * 60} className="role">
                  <div className="small">
                    {role.start ? <time dateTime={role.start}>{role.period}</time> : role.period}
                  </div>
                  <div>
                    <h3>{role.company}</h3>
                    <div className="job-title">{role.title}</div>
                    {role.body && <p>{role.body}</p>}
                    {role.work && (
                      <div className="role-links">
                        {role.work.map(({ name, slug }) => (
                          <Link href={'/work/' + slug} key={slug}>
                            {name} <Arrow />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </Entry>
              </li>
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
            items={projects.map((project, i) => ({
              slug: project.slug,
              group: project.group,
              card: <ProjectCard project={project} index={i} />,
            }))}
          />
        </div>
      </section>
      <div className="gallery" aria-hidden="true">
        {[
          ['dawn', 'orbit', 'crest', 'open', 'dusk', 'relic'],
          ['open', 'crest', 'relic', 'dusk', 'orbit', 'dawn'],
        ].map((strip, i) => (
          <Strip key={i} reverse={i === 1}>
            {strip.concat(strip).map((item, j) => (
              <div key={j} className={'tile ' + item}>
                {['orbit', 'open', 'relic'].includes(item) && (
                  <Image unoptimized width={480} height={480} alt="" src={'/' + item + '.webp'} />
                )}
              </div>
            ))}
          </Strip>
        ))}
      </div>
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
        <dl className="skills">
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
